/*
    MOKIT Loader v2.1 (회사용) — 직원 PC의 ScriptUI Panels 폴더에 이 파일 하나만 넣으세요.
    실행할 때마다 인터넷(GitHub: github.com/broadchester/mokit)에서 최신 Mokit_core.jsx 를 받아 옵니다.
    인터넷이 안 되면 아이맥 공유 폴더 → OneDrive의 MOKIT 폴더 순서로 찾습니다.
    Mac: 공유 폴더가 끊겨 있으면(재부팅 후) 키체인에 저장된 비밀번호로 자동 연결을 시도합니다.
    아이맥에 연결할 수 없으면 마지막으로 불러온 사본(오프라인 사본)으로 열립니다.

    설치 위치
      Win : C:\Program Files\Adobe\Adobe After Effects <버전>\Support Files\Scripts\ScriptUI Panels\
      Mac : /Applications/Adobe After Effects <버전>/Scripts/ScriptUI Panels/
*/

(function MokitLoader(thisObj) {
    // ===================== 설정 (처음 한 번만 수정) =====================
    // 위에서부터 차례로 찾아봅니다. 이름(.local)은 IP가 바뀌어도 그대로라서 먼저 둡니다.
    var HOSTS = [
        "Bzup-KGBui-iMac.local",    // 아이맥 이름 — 시스템 설정 > 일반 > 공유 > 맨 아래 '로컬 호스트 이름'
        "Bzup-KGBui-iMac",          // Windows가 .local을 못 찾을 때 쓰는 이름
        "172.30.1.77"               // 마지막 대안: IP 주소 (고정해 두었다면 가장 확실)
    ];
    var SHARE = "MOKIT";            // 아이맥에서 공유한 폴더 이름
    var LOCAL = "/Users/bzup_kgb/MOKIT"; // 아이맥 본인: 공유 폴더의 실제 위치 (SMB 없이 바로 읽음)
    var REPO = "broadchester/mokit", BRANCH = "main";
    // 저장소가 비공개일 때만: GitHub에서 만든 읽기 전용 토큰 (github_pat_…). 공개 저장소면 비워 둠.
    var TOKEN = "";
    var WEB = "https://raw.githubusercontent.com/" + REPO + "/" + BRANCH + "/Mokit_core.jsx";            // 공개 저장소
    var API_URL = "https://api.github.com/repos/" + REPO + "/contents/Mokit_core.jsx?ref=" + BRANCH;    // 비공개 저장소 (토큰)
    // ===================================================================
    var FILE = "Mokit_core.jsx";
    var HOST = HOSTS[0];            // 안내 문구용

    // 사무실 밖 PC: OneDrive 안의 MOKIT 폴더 (아이맥이 MOKIT을 열 때마다 최신 버전을 여기로 복사해 둠)
    //   Windows: C:\Users\<이름>\OneDrive - <회사>\MOKIT     Mac: ~/Library/CloudStorage/OneDrive-<회사>/MOKIT
    function oneDrive() {
        var roots = [], out = [], i, fs;
        try {
            if ($.os.indexOf("Windows") !== -1) {
                var envs = [$.getenv("OneDriveCommercial"), $.getenv("OneDrive")];
                for (i = 0; i < envs.length; i++) if (envs[i]) roots.push(envs[i]);
                var home = $.getenv("USERPROFILE");
                if (home) { fs = new Folder(home).getFiles("OneDrive*"); for (i = 0; i < fs.length; i++) if (fs[i] instanceof Folder) roots.push(fs[i].fsName); }
            } else {
                fs = new Folder("~/Library/CloudStorage").getFiles("OneDrive*");
                for (i = 0; i < fs.length; i++) if (fs[i] instanceof Folder) roots.push(fs[i].fsName);
            }
        } catch (e) {}
        for (i = 0; i < roots.length; i++) out.push(roots[i] + "/" + SHARE + "/" + FILE);
        return out;
    }

    // Mac: mount smb://<아이맥>/MOKIT when it isn't — only if the iMac answers a 1-second ping, so it never stalls AE
    function autoMount() {
        if ($.os.indexOf("Windows") !== -1 || new Folder(LOCAL).exists) return false;
        for (var i = 0; i < HOSTS.length; i++) {
            try {
                var h = HOSTS[i];
                var ping = system.callSystem("/sbin/ping -c 1 -t 1 " + h + " >/dev/null 2>&1 && echo OK");
                if (String(ping).indexOf("OK") < 0) continue;
                system.callSystem("/usr/bin/osascript -e 'try' -e 'mount volume \"smb://" + h + "/" + SHARE + "\"' -e 'end try'");
                for (var k = 0; k <= 3; k++) {
                    if (new File("/Volumes/" + SHARE + (k ? "-" + k : "") + "/" + FILE).exists) return true;
                }
            } catch (e) {}
        }
        return false;
    }

    function candidates() {
        var list = [], i;
        if ($.os.indexOf("Windows") !== -1) {
            list = list.concat(oneDrive());                                 // OneDrive 먼저 (연결 안 되는 \\아이맥은 오래 멈출 수 있음)
            for (i = 0; i < HOSTS.length; i++) list.push("//" + HOSTS[i] + "/" + SHARE + "/" + FILE); // \\이름\MOKIT\...
        } else {
            list.push(LOCAL + "/" + FILE);                                  // 아이맥 본인
            list.push("/Volumes/" + SHARE + "/" + FILE);                    // 직원 Mac: 연결된 공유 폴더
            for (i = 1; i <= 3; i++) list.push("/Volumes/" + SHARE + "-" + i + "/" + FILE); // 두 번 연결돼 이름이 MOKIT-1 이 된 경우
            var found = false;
            for (i = 0; i < list.length && !found; i++) { try { found = new File(list[i]).exists; } catch (eF) {} }
            // 공유 폴더가 안 붙어 있으면(재부팅 후 흔함) 직접 연결해 봄 — 아이맥이 응답할 때만, 키체인에 저장된 비밀번호로
            if (!found && autoMount()) {
                for (i = 0; i < list.length && !found; i++) { try { found = new File(list[i]).exists; } catch (eF2) {} }
            }
            // 사무실 밖 Mac: OneDrive는 위에서 못 찾았을 때만 (macOS 권한 창 / 동기화 대기로 패널이 멈추는 걸 막기 위해)
            if (!found) list = list.concat(oneDrive());
        }
        return list;
    }

    var cacheDir = new Folder(Folder.userData.fsName + "/MOKIT");
    var cacheFile = new File(cacheDir.fsName + "/" + FILE);

    function clearPanel(p) { while (p.children.length > 0) p.remove(p.children[0]); }

    function showOffline(p) {
        clearPanel(p);
        p.orientation = "column"; p.alignChildren = ["fill", "top"]; p.margins = 12; p.spacing = 8;
        var t = p.add("statictext", undefined,
            "MOKIT을 불러올 수 없습니다.\n\n" +
            "인터넷(GitHub)과 아이맥 공유 폴더에 모두 연결되지 않았고, 저장된 오프라인 사본도 없습니다.\n\n" +
            "• 인터넷 연결 확인 (github.com 이 열리는지)\n" +
            "• 아이맥이 켜져 있는지 확인\n" +
            "• 같은 사내 네트워크(와이파이)인지 확인\n" +
            "• Mac: Finder > 이동 > 서버에 연결 > smb://" + HOST + "/" + SHARE + "\n" +
            "• Windows: 탐색기 주소창에 \\\\" + HOST + "\\" + SHARE + " 입력 후 로그인\n" +
            "• 사무실 밖: OneDrive에 MOKIT 폴더가 동기화됐는지 확인",
            { multiline: true });
        t.preferredSize = [260, 170];
        var b = p.add("button", undefined, "다시 시도");
        b.onClick = function () { load(p); };
        p.layout.layout(true);
    }

    // read the whole file as text (works with OneDrive placeholders and Korean paths where $.evalFile fails)
    function readText(f) {
        try {
            f.encoding = "UTF-8";
            if (!f.open("r")) return null;
            var t = f.read();
            f.close();
            if (t && t.charCodeAt(0) === 0xFEFF) t = t.substr(1);
            // a complete core ends with its own call; a half-synced file doesn't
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
    function runText(t) { eval(t); }

    // 인터넷에서 받기: Mac·Windows(10 이상)에 기본으로 있는 curl 사용 · 연결 3초 / 전체 15초 제한이라 오프라인이면 바로 넘어감
    // 받는 곳은 영문 경로 (Windows 사용자 이름이 한글이어도 명령이 깨지지 않게)
    function fetchWeb() {
        var win = $.os.indexOf("Windows") !== -1, dir, tmp;
        try {
            dir = win ? new Folder("C:/Users/Public/MOKIT") : new Folder(Folder.temp.fsName + "/MOKIT");
            if (!dir.exists) dir.create();
            tmp = new File(dir.fsName + "/Mokit_core.download");
            try { if (tmp.exists) tmp.remove(); } catch (e0) {}
            var cmd = (win ? "curl.exe" : "/usr/bin/curl") + " -fsSL --connect-timeout 3 --max-time 15 -o \"" + tmp.fsName + "\" ";
            if (TOKEN) cmd += "-H \"Authorization: Bearer " + TOKEN + "\" -H \"Accept: application/vnd.github.raw\" \"" + API_URL + "\"";
            else cmd += "\"" + WEB + "?t=" + new Date().getTime() + "\"";                          // ?t= : 캐시 대신 최신 파일
            system.callSystem(cmd);
            if (!tmp.exists) return null;
            var t = readText(tmp);                                 // 내용이 온전한지(끝까지 받았는지) 확인
            try { tmp.remove(); } catch (e1) {}
            return t;
        } catch (e) { try { if (tmp && tmp.exists) tmp.remove(); } catch (e2) {} return null; }
    }   // own scope: the core is one self-contained function

    function load(p) {
        var text = null, fromCache = false, source = "shared", tried = [], i, list = [];
        // 아이맥 본인은 원본을 바로 읽음 · 나머지 PC는 인터넷 먼저
        var isHost = false;
        try { isHost = $.os.indexOf("Windows") === -1 && new File(LOCAL + "/" + FILE).exists; } catch (eH) {}
        if (!isHost) { text = fetchWeb(); if (text) source = "web"; }
        if (!text) list = candidates();
        for (i = 0; i < list.length && !text; i++) {
            var f = new File(list[i]);
            var ok = false; try { ok = f.exists; } catch (eX) {}
            if (!ok) continue;
            text = readText(f);
            if (!text) tried.push(f.fsName);
        }
        if (text) saveCache(text);                // keep an offline copy for days the iMac is off
        else if (cacheFile.exists) { text = readText(cacheFile); fromCache = !!text; }

        if (!text) {
            if (tried.length) alert("MOKIT: 파일을 찾았지만 읽을 수 없습니다.\n" + tried.join("\n") +
                "\n\nOneDrive라면 MOKIT 폴더 우클릭 > '이 장치에 항상 유지'를 켜고 동기화가 끝난 뒤 다시 열어 주세요.", "MOKIT");
            if (p instanceof Panel || p instanceof Window) showOffline(p);
            else if (!tried.length) alert("MOKIT: 아이맥 공유 폴더에 연결할 수 없습니다.\nsmb://" + HOST + "/" + SHARE);
            return;
        }

        if (p && p.children) clearPanel(p);
        $.global.MOKIT_PANEL = (p instanceof Panel) ? p : null;
        $.global.MOKIT_SOURCE = fromCache ? "cache" : source;
        // 회사 전용 설정은 본체가 아니라 이 로더에만 있음: 리포트를 받을 아이맥, OneDrive 미러
        $.global.MOKIT_SITE = { hosts: HOSTS, share: SHARE, local: LOCAL, cloud: true, hubName: "the iMac", hubNameKo: "아이맥" };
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
