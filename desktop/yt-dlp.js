const { spawn } = require('node:child_process');

function spawnYtDlp(executable, args) {
    // Run YouTube's challenge solver with the Node runtime shipped in Electron.
    return spawn(executable, ['--js-runtimes', `node:${process.execPath}`, ...args], {
        env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' },
        windowsHide: true,
    });
}

module.exports = { spawnYtDlp };
