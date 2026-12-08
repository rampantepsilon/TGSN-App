// Initialize the Neutralino application
Neutralino.init();

//Initialize Menu
const menu = [
    {
        id: 'file',
        text: 'App',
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
    },
    {
        id: 'findUsOn',
        text: 'Find Us On...',
        menuItems: [
            {
                id: 'website',
                text: 'Website',
            },
            {
                id: 'discord',
                text: 'Discord',
            },
            {
                text: '-'
            },
            {
                id: 'youtube',
                text: 'YouTube',
            },
            {
                id: 'twitch',
                text: 'Twitch',
            },
            {
                text: '-'
            },
            {
                id: 'twitter',
                text: 'Twitter',
            },
            {
                id: 'mastodon',
                text: 'Mastodon',
            },
            {
                id: 'bluesky',
                text: 'Bluesky',
            }
        ]
    },
    {
        id: 'view',
        text: 'About',
        menuItems: [
            {
                id: 'changelog',
                text: 'Changelog',
            },
            {
                text: '-',
            },
            {
                text: 'TGSN App',
                isDisabled: true,
            },
            {
                text: 'v' + NL_APPVERSION,
                isDisabled: true,
            },
            {
                text: `Release Channel: ` + NL_buildType,
                isDisabled: true,
            },
            {
                text: `Neutralinojs ` + NL_VERSION,
                isDisabled: true,
            }
        ]
    }
];

let adminMenu = {
    id: 'admin',
    text: 'Network Admin Tools',
    menuItems: [
        {
            id: 'twitchDash',
            text: 'Twitch Dashboard',
        },
        {
            id: 'youtubeDash',
            text: 'YouTube Studio',
        },
        {
            id: 'scheduleBuilder',
            text: 'Schedule Builder',
        },
    ]
}

async function setupMenu() {
    const value = await Neutralino.storage.getData('skipMinimizeConfirmation').catch(() => null);
    if (value === "true") {
        const item = menu[0].menuItems.find(i => i.id === 'minToTray');
        item.isChecked = true;
        menu[menu.length] = { id: 'minToTrayText', text: 'Minimize To Tray Active' };
    }

    await Neutralino.window.setMainMenu(menu);
}

Neutralino.events.on('ready', setupMenu);

Neutralino.events.on('mainMenuItemClicked', async (event) => {
    switch (event.detail.id) {
        case 'changelog':
            window.open('updater.html', '_self');
            break;
        case 'minToTray':
            const item = menu[0].menuItems.find(i => i.id === 'minToTray');
            item.isChecked = !item.isChecked;
            if (item.isChecked == true) {
                menu[menu.length] = { id: 'minToTrayText', text: 'Minimize To Tray Active' };
                await Neutralino.storage.setData("skipMinimizeConfirmation", "true");
                menu
            } else {
                menu.splice(menu.indexOf({ id: 'minToTrayText' }), 1);
                await Neutralino.storage.clear();
            }
            await Neutralino.window.setMainMenu(menu);
            break;
        case 'quit':
            await Neutralino.storage.clear();
            await Neutralino.app.exit();
            break;
        case 'youtube':
            window.open('https://www.youtube.com/@tgsnetwork');
            break;
        case 'twitch':
            window.open('https://www.twitch.tv/thegamingsaloonnetwork');
            break;
        case 'website':
            window.open('https://tgsnetwork.org');
            break;
        case 'discord':
            window.open('https://discord.gg/0n4kMmEMe1B1ZHuw');
            break;
        case 'twitter':
            window.open('https://twitter.com/tgsaloon');
            break;
        case 'mastodon':
            window.open('https://mastodon.social/@tgsnetwork');
            break;
        case 'bluesky':
            window.open('https://bsky.app/profile/tgsaloon.bsky.social');
            break;
        case 'twitchDash':
            window.open('https://dashboard.twitch.tv/u/thegamingsaloonnetwork/stream-manager');
            break;
        case 'youtubeDash':
            window.open('https://studio.youtube.com/channel/UCjsRZM3DrnlTrUP8z6XH5jg');
            break;
        case 'scheduleBuilder':
            window.open('/schedule/builder.html', '_self');
            break;
    }
})

async function initTray() {
    //await Neutralino.os.showNotification('test', 'test', 'INFO')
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