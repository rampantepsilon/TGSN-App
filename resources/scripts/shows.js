let showPanel = document.getElementById('currentShow');

function showStream() {
    const today = new Date();
    const dayIndex = today.getDay();
    const monthIndex = today.getMonth();
    const date = today.getDate();

    //console.log(monthIndex, date);

    if (monthIndex == 11) {
        const yeeStream = db.collection('schedule').doc('yee');
        yeeStream.onSnapshot(doc => {
            const data = doc.data();

            if (data[date] != undefined) {
                showPanel.innerHTML = 'Year-End Extravaganza<br>' + data[date];
            } else {
                showPanel.innerHTML = "None";
            }
        })
    } else {
        switch (dayIndex) {
            case 0:
                showPanel.innerHTML = "The Gaming Saloon / The Gaming Saloon Reviews";
                break;
            case 1:
                showPanel.innerHTML = "None";
                break;
            case 2:
                showPanel.innerHTML = "None";
                break;
            case 3:
                showPanel.innerHTML = "None";
                break;
            case 4:
                showPanel.innerHTML = "Peace Plays / Peace Makes";
                break;
            case 5:
                showPanel.innerHTML = "Tales From The Cube / Across The Cubiverse";
                break;
            case 6:
                showPanel.innerHTML = "Rampant Gaming";
                break;
        }
    }
}