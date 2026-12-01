// Initialize the Neutralino application
Neutralino.init();

//Initialize Menu
const menu = [
    {
        id: 'file',
        text: 'File',
        menuItems: [
            { id: 'minToTray', text: 'Minimize To Tray', isChecked: false },
            { text: '-' }, // Separator
            {
                id: 'quit', text: 'Quit', onClick: async () => {
                    await Neutralino.storage.clear();
                    await Neutralino.app.exit();
                }
            }
        ]
    }
];

async function setupMenu() {
    if (Neutralino.storage.getData('skipMinimizeConfirmation') === "true") {
        const item = menu[0].menuItems.find(i => i.id === 'minToTray');
        item.isChecked = true;
        menu[1] = { id: 'minToTrayText', text: 'Minimize To Tray Active' };
    }

    await Neutralino.window.setMainMenu(menu);
}

Neutralino.events.on('ready', setupMenu);

Neutralino.events.on('mainMenuItemClicked', async (event) => {
    switch (event.detail.id) {
        case 'minToTray':
            const item = menu[0].menuItems.find(i => i.id === 'minToTray');

            item.isChecked = !item.isChecked;

            if (item.isChecked == true) {
                menu[1] = { id: 'minToTrayText', text: 'Minimize To Tray Active' };
                await Neutralino.storage.setData("skipMinimizeConfirmation", "true");
                menu
            } else {
                menu.splice(1, 1);
                await Neutralino.storage.clear();
            }

            await Neutralino.window.setMainMenu(menu);

            break;
        case 'quit':
            await Neutralino.storage.clear();
            await Neutralino.app.exit();
            break;
    }
})

async function initTray() {
    // Set up the tray menu options
    let tray = {
        icon: '/resources/images/tgsn.jpg', // Ensure this image path is correct
        menuItems: [
            { id: "toggle", text: "Open App" },
            //{ id: "minToTray", text: "Minimize to Tray" },
            { id: "sep", text: "-" },
            { id: "quit", text: "Quit App" }
        ]
    };

    await Neutralino.os.setTray(tray);
}

// Handle menu item interactions
Neutralino.events.on('trayMenuItemClicked', async (event) => {
    const menuItemId = event.detail.id;

    if (menuItemId === 'toggle') {
        let isVisible = await Neutralino.window.isVisible();
        if (isVisible) {
            return;
        } else {
            // Optional: Position the window near the cursor or tray coordinates before showing
            await Neutralino.window.show();
            await Neutralino.window.focus();
        }
    }
    else if (menuItemId === 'quit') {
        await Neutralino.storage.clear();
        await Neutralino.app.exit();
    }
});

Neutralino.events.on('windowClose', async (event) => {
    // Ask user if they want to minimize to tray
    try {
        //Check if remember Minimize option is set
        let skipMinimizeConfirmation = false;
        try {
            const storedVal = await Neutralino.storage.getData("skipMinimizeConfirmation");
            skipMinimizeConfirmation = (storedVal === "true");
        } catch (e) {
            // Key doesn't exist yet in storage; safe to ignore
        }

        // Minimize to tray if option is set
        if (skipMinimizeConfirmation) {
            await Neutralino.window.hide();
            return;
        }

        else {
            await Neutralino.app.exit();
        }
    } catch (err) {
        console.error("Error showing close dialog:", err);
    }
})
// Initialize the tray on start
initTray();