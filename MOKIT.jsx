﻿/*
    MOKIT Loader v3 — After Effects의 ScriptUI Panels 폴더에 이 파일 하나만 넣으세요.
    MOKIT을 열 때마다 인터넷(GitHub)에서 최신 Mokit_core.jsx 를 받아 옵니다.
    인터넷이 안 되면 마지막으로 받은 사본(오프라인 사본)으로 열립니다.

    설치 위치
      Mac : /Applications/Adobe After Effects <버전>/Scripts/ScriptUI Panels/
      Win : C:\Program Files\Adobe\Adobe After Effects <버전>\Support Files\Scripts\ScriptUI Panels\
    필요한 설정 (한 번)
      After Effects 환경설정 > 스크립팅 및 표현식 > "스크립트가 파일을 쓰고 네트워크에 액세스하도록 허용" 체크
*/

(function MokitLoader(thisObj) {
    // ===================== 설정 =====================
    var REPO = "broadchester/mokit", BRANCH = "main";
    // 저장소가 비공개일 때만: GitHub에서 만든 읽기 전용 토큰 (github_pat_…). 공개 저장소면 비워 둠.
    var TOKEN = "";
    // ================================================
    var FILE = "Mokit_core.jsx";
    var WEB = "https://raw.githubusercontent.com/" + REPO + "/" + BRANCH + "/" + FILE;              // 공개 저장소
    var API_URL = "https://api.github.com/repos/" + REPO + "/contents/" + FILE + "?ref=" + BRANCH;   // 비공개 저장소 (토큰)

    var isWin = $.os.indexOf("Windows") !== -1;
    var cacheDir = new Folder(Folder.userData.fsName + "/MOKIT");
    var cacheFile = new File(cacheDir.fsName + "/" + FILE);
    var lastError = "";

    // whole file as text; a complete core contains MOKIT_PANEL (a half-downloaded file or an error page doesn't)
    function readText(f) {
        try {
            f.encoding = "UTF-8";
            if (!f.open("r")) return null;
            var t = f.read();
            f.close();
            if (t && t.charCodeAt(0) === 0xFEFF) t = t.substr(1);
            if (!t || t.length < 1000 || t.indexOf("MOKIT_PANEL") === -1) return null;
            return t;
        } catch (e) { try { f.close(); } catch (e2) {} return null; }
    }
    function saveCache(t) {
        try {
            if (!cacheDir.exists) cacheDir.create();
            cacheFile.encoding = "UTF-8";
            if (cacheFile.open("w")) { cacheFile.write("\uFEFF" + t); cacheFile.close(); }
        } catch (e) {}
    }
    function runText(t) { eval(t); }   // own scope: the core is one self-contained function

    // download with curl (built into macOS and Windows 10+) · 3 s to connect, 20 s in all, so an offline PC moves on at once
    // saved under an English-only path so a Korean user name can't break the command
    function fetchWeb() {
        var dir, tmp;
        try {
            dir = isWin ? new Folder("C:/Users/Public/MOKIT") : new Folder(Folder.temp.fsName + "/MOKIT");
            if (!dir.exists) dir.create();
            tmp = new File(dir.fsName + "/Mokit_core.download");
            try { if (tmp.exists) tmp.remove(); } catch (e0) {}
            var cmd = (isWin ? "curl.exe" : "/usr/bin/curl") + " -fsSL --connect-timeout 3 --max-time 20 -o \"" + tmp.fsName + "\" ";
            if (TOKEN) cmd += "-H \"Authorization: Bearer " + TOKEN + "\" -H \"Accept: application/vnd.github.raw\" \"" + API_URL + "\"";
            else cmd += "\"" + WEB + "?t=" + new Date().getTime() + "\"";
            system.callSystem(cmd);
            if (!tmp.exists) { lastError = "download failed (no internet, or GitHub blocked)"; return null; }
            var t = readText(tmp);
            try { tmp.remove(); } catch (e1) {}
            if (!t) lastError = "downloaded file was incomplete";
            return t;
        } catch (e) {
            lastError = e.toString();
            try { if (tmp && tmp.exists) tmp.remove(); } catch (e2) {}
            return null;
        }
    }

    function clearPanel(p) { while (p.children.length > 0) p.remove(p.children[0]); }

    function showOffline(p) {
        clearPanel(p);
        p.orientation = "column"; p.alignChildren = ["fill", "top"]; p.margins = 12; p.spacing = 8;
        var t = p.add("statictext", undefined,
            "MOKIT을 불러올 수 없습니다.\n\n" +
            "인터넷(GitHub)에서 받지 못했고, 저장된 오프라인 사본도 없습니다.\n" +
            (lastError ? "(" + lastError + ")\n" : "") + "\n" +
            "• 인터넷 연결 확인 (github.com 이 열리는지)\n" +
            "• 환경설정 > 스크립팅 및 표현식 >\n   '스크립트가 파일을 쓰고 네트워크에 액세스하도록 허용' 체크",
            { multiline: true });
        t.preferredSize = [260, 150];
        var b = p.add("button", undefined, "다시 시도");
        b.onClick = function () { load(p); };
        p.layout.layout(true);
    }

    function load(p) {
        var text = fetchWeb(), source = "web";
        if (text) saveCache(text);                                   // offline copy for days without internet
        else if (cacheFile.exists) { text = readText(cacheFile); source = "cache"; }

        if (!text) {
            if (p instanceof Panel || p instanceof Window) showOffline(p);
            else alert("MOKIT: 인터넷(GitHub)에서 받지 못했고 오프라인 사본도 없습니다.\n" + lastError, "MOKIT");
            return;
        }

        if (p && p.children) clearPanel(p);
        $.global.MOKIT_PANEL = (p instanceof Panel) ? p : null;
        $.global.MOKIT_SOURCE = source;
        $.global.MOKIT_SITE = null;                                  // no team hub any more: reports stay on each computer
        try {
            runText(text);
        } catch (e) {
            alert("MOKIT 로드 중 오류\n" + e.toString() + (e.line ? "\n(line " + e.line + ")" : ""), "MOKIT");
        }
        $.global.MOKIT_PANEL = null;
        $.global.MOKIT_SOURCE = null;
    }

    load(thisObj);
})(this);
