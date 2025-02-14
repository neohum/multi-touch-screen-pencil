const { app, BrowserWindow, screen, ipcMain } = require('electron')
const path = require('path')

let mainWindow; // 메인 윈도우
let floatingIconWindow; // 플로팅 아이콘 윈도우

function createWindow() {
    const { width, height } = screen.getPrimaryDisplay().workAreaSize

    mainWindow = new BrowserWindow({
        width: width,
        height: height,
        x: 0,
        y: 0,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        },
        transparent: true,
        frame: false,
    });

    mainWindow.loadFile('index.html');

    createFloatingIconWindow(); // 플로팅 아이콘 윈도우 생성

    // mainWindow.webContents.openDevTools(); // 개발자 도구 필요시 활성화
}

function createFloatingIconWindow() {
    floatingIconWindow = new BrowserWindow({
        width: 80, // 아이콘 창 크기 조정
        height: 40,
        x: 10, // 초기 위치 조정
        y: 10,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        },
        transparent: true,
        frame: false,
        alwaysOnTop: true, // 항상 최상위 유지
        resizable: false,
        movable: false, // 아이콘 창 이동 불가 (원하는 경우 false 로 변경)
    });

    
    // floatingIconWindow.webContents.openDevTools(); // 플로팅 아이콘 윈도우 개발자 도구 필요시 활성화
}


app.whenReady().then(() => {
    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });

    // 'toggle-toolbar-visibility' 메시지 처리: 메인 윈도우 툴바 가시성 토글
    ipcMain.on('toggle-toolbar-visibility', () => {
        if (mainWindow) {
            mainWindow.webContents.send('toggle-toolbar'); // 메인 윈도우에 툴바 토글 이벤트 전달
        }
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});