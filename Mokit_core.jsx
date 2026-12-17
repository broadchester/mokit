/*
    MOKIT v1.96 — After Effects dockable motion toolkit

    [Install]
      Copy this file to the ScriptUI Panels folder → restart AE → Window menu (bottom) → "Mokit.jsx" → dock it.
        Win : C:\Program Files\Adobe\Adobe After Effects <ver>\Support Files\Scripts\ScriptUI Panels\
        Mac : /Applications/Adobe After Effects <ver>/Scripts/ScriptUI Panels/

    [v1.96] No team-specific settings inside: the team loader passes them as $.global.MOKIT_SITE. Installed on its own,
            MOKIT has no hub (reports are saved on this computer).
    [v1.95] Loader v2 downloads the core from the web first; offline-copy message updated.
    [v1.94] Merge Text: the layer name gets a space wherever the text got one (gap or new line).
    [v1.93] Merge works on text layers too: one text layer in reading order, styles per piece kept, first piece stays put.
    [v1.92] Merge names the new layer by joining the layer names top to bottom (A + B → AB).
    [v1.91] Merge keeps the Position style: separate X / Y if the originals used it (or if they were mixed), else combined.
    [v1.90] Open new no longer applies to Reveal (Reveal always stays in the current comp).
    [v1.89] PRECOMP: "Open new" toggle (saved) — after a precomp is made, step into the new comp instead of staying outside.
    [v1.88] Precomps MOKIT resizes (Fit All / Largest / Bottom / Reveal) are rebuilt as a comp made at that size, so a layer
            switched to 3D inside no longer jumps (AE bug: a script-resized comp keeps its old default camera).
    [v1.87] ARRANGE: one ORDER switch (Ascending = top smallest / Descending = top largest) for Spread and Sort;
            Fixed step counts from a Base — Small (smallest stays) or Large (largest stays)
    [v1.86] Trace removed from the panel (unreliable round trip through Illustrator)
    [v1.85] Overshoot in readable numbers — Bounce % (of the arriving speed), Hz, Settle in frames — and a Floor mode
            (bounces off the end value like a ball, never past it). Old Elastic Controller: % ≈ Amp × 0.63, Hz = Freq ÷ 100, s ≈ 84.7 ÷ Decay
    [v1.84] Opened from the offline copy: the status line says so with the version and how to reconnect
    [v1.83] Precomp of a text / shape layer works like "Leave all attributes": effects (keys, expressions), masks, blending mode
            go onto the precomp layer with the transforms and layer styles (Pack one layer, Reveal Precomp)
    [v1.82] CRASH FIX: precomp naming no longer uses regular expressions — ExtendScript's regex engine crashed AE on a certain
            layer name (case-insensitive patterns with Korean). Same rules, plain string checks
    [v1.81] Removes MOKIT helper nulls left in a project by a crash (when the panel opens and before Pack)
    [v1.80] PRECOMP CRASH FIX: no more pixel reading (sampleImage) — it could crash AE's renderer. Shape layers: geometry + half the
            widest stroke (no miter margin); other layers: AE's own box
    [v1.79] Flow: two selected keys side by side → one steady speed between them (straight in the graph), no stop at either end
    [v1.78] Flow (KEYFRAME INFLUENCE): selected keys don't stop the motion — speed in = speed out (continues a Linear part)
    [v1.77] Reveal Layer: every selected layer comes in on its own; Alt-click a direction for the grouped way (others follow the largest)
    [v1.76] PRECOMP Largest / Bottom / Fit All: sizes from the real pixels (sampleImage) — no transparent image margins,
            no extra room around strokes; nothing sticks out
    [v1.75] Unpack Keep keys: no null — the precomp's transform is merged into the layers, its Position / Opacity keys copied onto them;
            a null only when its scale / rotation animates (or both inside and outside have Position keys)
    [v1.74] Unpack FIX: copied layers are found by their layer id (v1.72–1.73 took the comp's top layer, which could be another layer
            → it got retimed / moved). If the copy can't be identified for sure, nothing is changed
    [v1.73] Unpack: locked layers inside work (unlocked while moving, locked again) · a precomp that fails is put back untouched
    [v1.72] Unpack (PRECOMP card): break precomp layers back into their layers, same place / order / timing ·
            Keep keys ON = moves as before (precomp transform on a null) · OFF = still frame, no transform keys
    [v1.71] Ask name: own name box — Cmd / Ctrl+V pastes (and a Paste button); paste works in the report box too
    [v1.70] Typing cursor: stays put while a Korean letter is put together (ㅇ · 이 · 인 → at the end of 인)
    [v1.69] Split works on text: one layer per word / line / letter, each exactly where it was (any alignment / line),
            fonts and sizes kept · SHAPE card → SPLIT / MERGE
    [v1.68] Reveal Mask: the slide end is stored relative to the layer start — the mask still fits after moving / staggering layers in time
    [v1.67] Text Fix / Bake Scale: mixed text (several fonts / sizes) keeps each part's own size — scaled run by run (AE 24.3+)
    [v1.66] Reveal Mask: window 1.5 px larger than the content, slide 2 px longer — no sliver peeking at the start, no shaved edges
    [v1.65] Reveal Mask = the Precomp look without a precomp: the layer slides in through a mask that stays still (expression cancels
            the slide), then the mask rides with the layer
    [v1.64] Reveal: third mode "Mask" — the layer stays, a content-sized rectangle mask opens from the side (wipe), rotation / flip safe;
            mode buttons Precomp · Layer · Mask (Precomp when the panel opens)
    [v1.63] Panel opens without touching OneDrive (a macOS permission prompt or a syncing OneDrive could hold it up and leave a hidden
            dialog → "Cannot run a script while a modal dialog is waiting"); the hub Mac syncs 4 s later, only after an update or every 6 h
    [v1.62] Typing: no empty first key (the first letter appears at the start; a layer that began earlier is trimmed to it)
            · spaces get no key of their own
    [v1.61] Typing: fixed "Unable to set text — value is undefined" (cursor line-end measuring); if measuring ever fails,
            Typing still finishes and the cursor follows the text box
    [v1.60] Typing cursor: no hidden helper layer (it could stop updating) — line ends are measured from the Source Text keys
            and looked up live, so moved keys stay right; trailing spaces move it too · Alt-click Typing: re-measure only
    [v1.59] Typing cursor = its own shape layer (text no longer shifts when it blinks), follows the end of the last line;
            width / height in px, colour, blink frames, gap, Y offset in its Effect Controls
    [v1.58] Typing = Source Text keyframes, one per step (도시 → ㄷ · 도 · 도ㅅ · 도시), editable in the timeline · cursor only in
            Effect Controls (on / off, colour, size X / Y %) · panel: Typing, f/step, Jamo
    [v1.57] Typing: driven by two linear keys on a "Typing %" slider (drag to place / retime) · cursor size (%) and colour
            (own style on the "|", AE 2025+) · cursor blinks before and after typing
    [v1.56] Typing (EXPRESSION card): text layers type in one character at a time from the timeline bar · frames per character
            (slider on the layer) · Jamo: Korean builds like a keyboard (ㅎ → 하 → 한) · optional blinking cursor
    [v1.55] OneDrive for PCs outside the office: the hub Mac copies ~/MOKIT/Mokit_core.jsx to OneDrive/MOKIT when MOKIT opens,
            and brings their reports (OneDrive/MOKIT/Reports) home to ~/MOKIT/Reports
    [v1.54] Wiggle with Fade OFF: same path as Fade ON (fixes "nothing added"); X / Y / Z axes apply either way; never shows ✓ when nothing was set
    [v1.53] PRECOMP with one layer: transforms + keys (scale, rotation, position, opacity…) stay on the precomp layer outside;
            3D layer → precomp layer 3D, inside 2D · text / shape box = whole life + Pad, sharp when scaled up (collapse)
    [v1.52] Timing: Down / Random start where the TOP selected layer starts, Up where the BOTTOM one starts (was: earliest selected start) — keys too
    [v1.51] Real fix for in-place Reveal Left / Right → Top: ExtendScript reads chained ternaries (a ? b : c ? d : e) wrongly;
            every chained ternary is now parenthesised (also: status colours, reveal icons, Fit All undo name)
    [v1.50] Reveal fix: 2D layers use exact 2D math again (the AE screen probe gave a wrong answer and turned Left / Right into Top);
            3D probe is only trusted after two known-answer checks pass
    [v1.49] Reveal writes what it keyed (layer, axis, values AE holds) into the report log — for tracking the Left/Right → Top case
    [v1.48] Reveal: on-screen direction is measured by AE (toComp) — 3D layers, Orientation / X / Y rotation, parents and cameras
            (e.g. inside a Pack precomp with 3D layers) no longer turn Left / Right into Top; perspective-correct slide distance in place
    [v1.47] Bug reports: unexpected errors are reported automatically to the hub Mac (MOKIT/Reports, .txt with comp, selection, last actions);
            report button (speech bubble) in the header to send a report by hand; offline reports wait on the PC and are sent next time; the hub Mac shows new reports on start
    [v1.46] Reveal: a new direction replaces an earlier reveal on the same layer (old Position keys in the window are cleared on X/Y/Z first) — fixes in-place Left/Right still coming from the top
    [v1.45] PRECOMP: "Bottom" — comp sized to the lowest selected layer in the timeline (clips like Largest)
    [v1.44] Reveal: directions are screen directions (rotated / flipped layers too) · precomp keeps the layer's own name
            (no Ask name) · size covers the whole life of the layer (Trim Paths lines) · warns when a slide would be too thin
    [v1.43] Largest / Fit All with 3D layers: same 3D view inside (cameras + lights copied, or a camera = AE default view),
            precomp centred on the original comp (AE cameras have no lens shift), Largest clips with a mask;
            3D layer sizes measured on screen through the camera
    [v1.42] Fix: moved / copied keyframes keep Linear / Hold (ease is restored before the interpolation type)
    [v1.41] Fix: Overshoot no longer cuts off 1 s after the key — it fades out completely
    [v1.40] Overshoot: Bounce / Speed / Settle controls; Live = sliders on the layer to tune while playing
    [v1.39] Wiggle axes: X / Y / Z toggles (default X + Y) — only the axes that are on shake
    [v1.38] Wiggle shakes X / Y only by default (Z keeps its value)
    [v1.37] Wiggle Fade: a keyed "Wiggle <property>" slider eases the shake to a stop from the timeline bar
    [v1.36] Loops on Path keyframes work: paths get a valueAtTime loop (loopOut / loopIn don't run on paths);
            Overshoot / Wiggle skip paths
    [v1.35] Largest / Fit All (and Reveal in place) measure shapes with their stroke, so strokes are not cut off
    [v1.34] Fix: Timing with keys on several layers / properties — every selected key is found and moved
    [v1.33] Precomp names: the most meaningful selected layer name (skips Shape Layer 1 / box1 / bg …, text first),
            unique in the project; "Ask name" toggle to type it each time
    [v1.32] ⚙ Settings: checkboxes choose which sections show (hidden ones leave the panel and the jump bar)
    [v1.31] Trace modes: Exact (every color) / Clean (4 / 8 / 16 of the image's colors, smooth lines, specks removed)
    [v1.30] Trace: precomps / video / PSD layers traced from the current frame; AI / EPS / PDF converted directly;
            the status line says why a layer was skipped
    [v1.29] TRACE card: image → vector shape layer in original colors (Illustrator Image Trace, full color)
    [v1.28] Reveal: a layer's masks set its size (precomp sized to the masked area; in place uses it too)
    [v1.27] 100% · 0°: rotation goes into the path points (group rotations stay as they were); a group only takes
            the rotation when it must (tilted rectangle / ellipse, uneven scale or skew inside)
    [v1.26] "100% · 0°": shape layers also get Rotation → 0° with the same look (groups / path points take the rotation)
    [v1.25] EXPRESSION card: loopOut cycle / pingpong / offset / continue (Alt: loopIn), Overshoot, Wiggle, On/Off, Clear
    [v1.24] Fix: Scale 100% on shape layers (missing helper) · error dialog tells you to Undo partial changes
    [v1.23] Scale 100%: bakes layer scale into text / shape layers (same look, same position, masks too)
    [v1.22] Merge Shapes (shape layers → one layer, one group each, transforms kept) · Reverse Order (flip selected stack)
    [v1.21] SHAPE card: Split Shapes — one shape layer per group / path (shared fills / strokes kept, anchors centered)
    [v1.20] Reveal: precomp layer + animation start at the CTI (inside starts at 0) · Align pulls layers / keys to the CTI
            (one property's keys move as a block) · LABEL COLOR removed · fixed inner timing for footage precomps
    [v1.19] Reveal Precomp toggle always starts ON (turning it OFF lasts only until the panel is reopened)
    [v1.18] Keyframe timing fixed: finds marquee-selected keys; unit auto — by layer / by property (one layer) /
            by key (one property: spreads the keys by Gap)
    [v1.17] Precomp timing: the precomp layer starts where its content started; inside, everything starts at frame 0;
            precomp length = content length (Reveal precomp mode and Pack)
    [v1.16] Sep XY (default ON): precomp layers from Reveal / Pack get separate X / Y Position
    [v1.15] LABEL COLOR card: label colors by size (colour-blind safe), status colours changed to blue / yellow / orange
    [v1.14] Styles out also works for Largest / Fit All: the largest styled layer's styles move onto the precomp layer
    [v1.13] Reveal "Precomp" toggle — OFF = in place: largest selected layer slides in from outside the comp frame,
            other selected layers are parented to it and follow (for use inside a Pack / Largest precomp)
    [v1.12] Styles out (default ON): layer styles move onto the precomp layer (Reveal; Pack with a single layer)
    [v1.11] Wider scrollbar, jump bar (ANC · EASE · TIME · ARR · REV · PRE), Alt+click a card title to open only that card
    [v1.10] Timing starts from the earliest selected layer in-point / keyframe (not the CTI)
    [v1.9] Precomps made by Reveal / Pack go into a "Precomp" folder in the project panel
    [v1.8] Timing: defaults Gap 10 / Every 1; with keyframes selected the selected keys are staggered
           (per layer, as a block) instead of the layers
    [v1.7] Team distribution: loaded by MOKIT.jsx (loader) from the shared folder on the hub Mac;
           shows a warning when running from the offline copy
    [v1.6] Scrollable panel (right scrollbar) + click a card title to fold it; status line pinned under the title
    [v1.5] Pack → Fit All (comp = box around every selected layer) + Pad margin
    [v1.4] Pack into Largest — precompose the selection, comp sized to the largest selected layer,
           every layer kept exactly where it was on screen
    [v1.3] renamed to MOKIT (Motion + Kit)

    [v1.2 changes]
      - Text Fix keeps the exact on-screen position (measures the visual center before/after)
      - Reveal no longer uses masks: the precomp itself is the frame
          · footage / solid / precomp : Leave all attributes → precomp = source size
          · text / shape (vector)    : precomp sized to the vector's own bounds,
                                       transforms (incl. keyframes, parent) moved onto the precomp layer
      - New name, neutral palette, rounded buttons and icons, compact Text Fix button

    [Scripting API — for bridges / other scripts]
      After the panel loads once, call it via $.global.Mokit
      Load without UI: $.global.MOKIT_HEADLESS = true; $.evalFile("<path>/Mokit.jsx");
      Mokit.silent = true  → throws instead of alerts
        Mokit.anchor("TL"|"T"|"TR"|"L"|"C"|"R"|"BL"|"B"|"BR")
        Mokit.influence(0-100, "in"|"out"|"both")
        Mokit.offset("asc"|"desc"|"random", gapFrames, everyN)   // selected keys if any, else layers
        Mokit.align()
        Mokit.random(gapFrames, everyN)
        Mokit.distribute("x"|"y"|"z"|"rot"|"scale"|"opacity", "asc"|"desc", fixedStep|null)
        Mokit.sort("x"|"y"|"z"|"rot"|"scale"|"opacity", "asc"|"desc")
        Mokit.text() · Mokit.bakeScale(withRotation=true)
        Mokit.reveal("left"|"right"|"top"|"bottom", frames=20, easeIn=100, inPlace=false)
        Mokit.pack("largest"|"bottom"|"fit", padPx=0)
        Mokit.splitShapes(centerAnchor=true, keepOriginal=false) · Mokit.mergeShapes(centerAnchor, keepOriginal)
        Mokit.reverseOrder()
        Mokit.loop("cycle"|"pingpong"|"offset"|"continue", useLoopIn=false) · Mokit.overshoot(bounce=6, speed=2.5, settle=6, live=true) · Mokit.wiggle(freq, amp, fadeFrames=30, axes="xy")
        Mokit.exprTool("toggle"|"clear")
        Mokit.trace("low"|"mid"|"high", removeWhite=false, "exact"|"clean", colors=8)   // needs Illustrator
      Every call returns { ok: true, count: n }.
*/

(function MokitToolkit(thisObj) {
    var NAME = "MOKIT";
    var VERSION = "1.96";
    var SECTION = "MokitToolkit";
    var DEFAULT_EASE = 33.33333;

    var API = $.global.Mokit = {};
    API.version = VERSION;
    API.silent = false;
    API.report = null; // set by the UI → results go to the status bar

    // =====================================================================
    // Core utilities
    // =====================================================================
    function stop(msg) { var e = new Error(msg); e.isUser = true; throw e; }

    var RUN_DEPTH = 0;
    function run(label, fn) {
        app.beginUndoGroup(NAME + ": " + label);
        var res;
        if (!RUN_DEPTH) NEW_PRECOMPS = [];
        RUN_DEPTH++;
        try {
            res = fn();
            RUN_DEPTH--;
            if (!RUN_DEPTH) {
                var openNew = API.openNew && NEW_PRECOMPS.length && res && res.ok !== false && label.indexOf("Reveal") !== 0;   // Reveal: stay outside
                try { flushFresh(openNew); } catch (eF) { FRESH_QUEUE = []; }
                if (openNew) openNewPrecomp();
            }
        } catch (e) {
            RUN_DEPTH = Math.max(0, RUN_DEPTH - 1);
            if (!RUN_DEPTH) { FRESH_QUEUE = []; NEW_PRECOMPS = []; }
            app.endUndoGroup();
            if (API.silent) throw e;
            if (e.isUser) {
                trailPush(label, "message: " + e.message);
                if (API.report) { API.report("✕ " + e.message, "err"); try { beep(); } catch (b) {} }
                else alert(e.message, NAME);
            } else {
                trailPush(label, "ERROR " + e.toString() + (e.line ? " (line " + e.line + ")" : ""));
                var sent = autoReport(label, e);
                if (API.report) API.report("✕ " + label + " failed · " + (sent === "shared" ? "report sent" : (sent === "pending" ? "report saved" : "no report")), "err");
                alert(label + " failed\n" + e.toString() + (e.line ? "\n(line " + e.line + ")" : "") + "\n\nPress Ctrl/Cmd+Z once to undo any partial change.\n일부만 바뀌었을 수 있으니 Ctrl/Cmd+Z를 한 번 눌러 되돌려 주세요.\n\n" + sentNote(sent), NAME);
            }
            return { ok: false, error: e.message };
        }
        app.endUndoGroup();
        trailPush(label, res && res.ok ? "ok" + (res.count !== undefined ? " · " + res.count : "") + (res.note ? " · " + res.note : "") + (res.msg ? " · " + res.msg : "") + (res.dbg ? "\n             " + res.dbg : "") : "done");
        if (API.report && res && res.ok) {
            var unit = res.unit || "layer";
            var unitTxt = res.count === 1 ? unit : (res.unitPl || unit + "s");
            var msg = "✓ " + label + (res.count !== undefined ? "  ·  " + res.count + " " + unitTxt : "");
            if (res.note) msg += "  ·  " + res.note;
            if (res.msg) msg += "  ·  " + res.msg;
            API.report(msg, res.msg ? "warn" : "ok");
        }
        return res;
    }

    function getComp() {
        var c = app.project.activeItem;
        if (!c || !(c instanceof CompItem)) stop("Open a composition timeline first.");
        return c;
    }
    function getSel(comp, min) {
        var s = comp.selectedLayers, a = [];
        for (var i = 0; i < s.length; i++) a.push(s[i]);
        if (a.length < min) stop("Select at least " + min + " layer" + (min > 1 ? "s." : "."));
        return a;
    }
    function byIndex(a) { a.sort(function (x, y) { return x.index - y.index; }); return a; }
    function unlocked(a) { var r = []; for (var i = 0; i < a.length; i++) if (!a[i].locked) r.push(a[i]); return r; }
    function copy(v) {
        if (typeof v === "number") return v;
        var r = []; for (var i = 0; i < v.length; i++) r.push(v[i]); return r;
    }
    function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
    function shuffle(a) {
        for (var i = a.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var t = a[i]; a[i] = a[j]; a[j] = t;
        }
        return a;
    }
    function easeArr(n, inf) {
        var r = []; for (var i = 0; i < n; i++) r.push(new KeyframeEase(0, clamp(inf, 0.1, 100))); return r;
    }
    function zeros(n) { var r = []; for (var i = 0; i < n; i++) r.push(0); return r; }

    function tr(L) { return L.property("ADBE Transform Group"); }
    function setProp(p, v, t) { if (p.numKeys > 0) p.setValueAtTime(t, v); else p.setValue(v); }

    function isCamOrLight(L) { return (L instanceof CameraLayer) || (L instanceof LightLayer); }
    function isText(L) { try { return !!L.property("ADBE Text Properties"); } catch (e) { return false; } }
    function hasBounds(L) {
        if (isCamOrLight(L)) return false;
        try { L.sourceRectAtTime(0, false); return true; } catch (e) { return false; }
    }

    function offsetProp(p, d) {
        if (p.numKeys > 0) {
            for (var k = 1; k <= p.numKeys; k++) {
                var v = copy(p.keyValue(k)); v[0] += d[0]; v[1] += d[1]; p.setValueAtKey(k, v);
            }
        } else {
            var v2 = copy(p.value); v2[0] += d[0]; v2[1] += d[1]; p.setValue(v2);
        }
    }
    // multiply a 2D/3D point property (x, y only) by (ax, ay), keyframes included
    function scaleVec2(p, ax, ay) {
        if (p.numKeys > 0) {
            for (var k = 1; k <= p.numKeys; k++) { var v = copy(p.keyValue(k)); v[0] *= ax; v[1] *= ay; p.setValueAtKey(k, v); }
        } else { var v2 = copy(p.value); v2[0] *= ax; v2[1] *= ay; p.setValue(v2); }
    }
    function offsetScalar(p, d) {
        if (p.numKeys > 0) { for (var k = 1; k <= p.numKeys; k++) p.setValueAtKey(k, p.keyValue(k) + d); }
        else p.setValue(p.value + d);
    }
    function offsetPosition(L, d) {
        var T = tr(L), p = T.property("ADBE Position");
        if (p.dimensionsSeparated) {
            offsetScalar(T.property("ADBE Position_0"), d[0]);
            offsetScalar(T.property("ADBE Position_1"), d[1]);
        } else offsetProp(p, d);
    }
    function getPos(L, axis, t) {
        var T = tr(L), p = T.property("ADBE Position");
        if (axis === 2 && !L.threeDLayer) return 0;
        if (p.dimensionsSeparated) return T.property("ADBE Position_" + axis).valueAtTime(t, false);
        var v = p.valueAtTime(t, false);
        return axis < v.length ? v[axis] : 0;
    }
    function setPos(L, axis, val, t) {
        var T = tr(L), p = T.property("ADBE Position");
        if (axis === 2 && !L.threeDLayer) return;
        if (p.dimensionsSeparated) { setProp(T.property("ADBE Position_" + axis), val, t); return; }
        var v = copy(p.valueAtTime(t, false));
        if (axis < v.length) { v[axis] = val; setProp(p, v, t); }
    }

    // layer-space point → parent space (2D: anchor, scale, Z rotation, position)
    function toParent(L, t, px, py) {
        var T = tr(L);
        var a = T.property("ADBE Anchor Point").valueAtTime(t, false);
        var s = T.property("ADBE Scale").valueAtTime(t, false);
        var rot = T.property("ADBE Rotate Z").valueAtTime(t, false) * Math.PI / 180;
        var lx = (px - a[0]) * s[0] / 100, ly = (py - a[1]) * s[1] / 100;
        var c = Math.cos(rot), sn = Math.sin(rot);
        return [getPos(L, 0, t) + lx * c - ly * sn, getPos(L, 1, t) + lx * sn + ly * c];
    }

    // =====================================================================
    // 1. Anchor (9 points)
    // =====================================================================
    var ANCHORS = {
        TL: [0, 0], T: [0.5, 0], TR: [1, 0],
        L: [0, 0.5], C: [0.5, 0.5], R: [1, 0.5],
        BL: [0, 1], B: [0.5, 1], BR: [1, 1]
    };
    var ANCHOR_NAMES = {
        TL: "Top Left", T: "Top", TR: "Top Right", L: "Left", C: "Center",
        R: "Right", BL: "Bottom Left", B: "Bottom", BR: "Bottom Right"
    };
    var ANCHOR_KO = {
        TL: "좌상단", T: "상단 중앙", TR: "우상단", L: "좌측 중앙", C: "정중앙",
        R: "우측 중앙", BL: "좌하단", B: "하단 중앙", BR: "우하단"
    };

    function moveAnchor(L, fx, fy, t) {
        if (L.locked || !hasBounds(L)) return false;
        var T = tr(L);
        var r = L.sourceRectAtTime(t, false);
        var ap = T.property("ADBE Anchor Point");
        var a = ap.valueAtTime(t, false);
        var dx = r.left + r.width * fx - a[0];
        var dy = r.top + r.height * fy - a[1];
        if (Math.abs(dx) < 1e-6 && Math.abs(dy) < 1e-6) return true;
        var s = T.property("ADBE Scale").valueAtTime(t, false);
        var rot = T.property("ADBE Rotate Z").valueAtTime(t, false) * Math.PI / 180;
        var lx = dx * s[0] / 100, ly = dy * s[1] / 100;
        var c = Math.cos(rot), sn = Math.sin(rot);
        offsetProp(ap, [dx, dy]);
        offsetPosition(L, [lx * c - ly * sn, lx * sn + ly * c]);
        return true;
    }

    API.anchor = function (code) {
        var f = ANCHORS[code];
        return run("Anchor → " + (ANCHOR_NAMES[code] || code), function () {
            if (!f) stop("Anchor code must be TL, T, TR, L, C, R, BL, B or BR.");
            var comp = getComp(), ls = getSel(comp, 1), t = comp.time, n = 0;
            for (var i = 0; i < ls.length; i++) if (moveAnchor(ls[i], f[0], f[1], t)) n++;
            if (!n) stop("No layer could take an anchor move (camera, light or locked).");
            return { ok: true, count: n };
        });
    };

    // =====================================================================
    // 2. Keyframe influence
    // =====================================================================
    API.influence = function (value, mode) {
        var lbl = mode === "in" ? "Ease In" : (mode === "out" ? "Ease Out" : "Ease Both");
        return run(lbl + " " + Math.round(value) + "%", function () {
            var comp = getComp();
            var inf = clamp(value, 0.1, 100);
            var props = comp.selectedProperties, count = 0;
            var B = KeyframeInterpolationType.BEZIER;
            for (var i = 0; i < props.length; i++) {
                var p = props[i];
                if (p.propertyType !== PropertyType.PROPERTY || !p.canVaryOverTime) continue;
                var keys = p.selectedKeys;
                for (var j = 0; j < keys.length; j++) {
                    var k = keys[j];
                    var inE = p.keyInTemporalEase(k), outE = p.keyOutTemporalEase(k);
                    var nIn = [], nOut = [];
                    for (var d = 0; d < inE.length; d++) {
                        nIn.push(mode !== "out" ? new KeyframeEase(0, inf) : inE[d]);
                        nOut.push(mode !== "in" ? new KeyframeEase(0, inf) : outE[d]);
                    }
                    var iT = mode !== "out" ? B : p.keyInInterpolationType(k);
                    var oT = mode !== "in" ? B : p.keyOutInterpolationType(k);
                    p.setInterpolationTypeAtKey(k, iT, oT);
                    p.setTemporalEaseAtKey(k, nIn, nOut);
                    count++;
                }
            }
            if (!count) stop("Select some keyframes first.");
            return { ok: true, count: count, unit: "key" };
        });
    };

    // ---------- Flow: no stop at a key — the speed going in = the speed going out ----------
    // For each selected middle key: if the segment before it is Linear, carry that speed on (the linear part flows
    // straight into the next move); if the one after is Linear, match that; otherwise the average speed between
    // the neighbouring keys (a smooth pass-through). Influence stays as it is; the key becomes Continuous.
    API.flow = function () {
        return run("Flow (continuous speed)", function () {
            var comp = getComp(), sel = collectSelectedKeys(comp), done = 0, ends = 0, holds = 0, i, j, d;
            var LIN = KeyframeInterpolationType.LINEAR, HOLD = KeyframeInterpolationType.HOLD, BEZ = KeyframeInterpolationType.BEZIER;
            function arr(v) { return (v instanceof Array) ? v : [v]; }
            function dist(a, b) { var s2 = 0; for (var q = 0; q < Math.min(a.length, b.length); q++) s2 += (b[q] - a[q]) * (b[q] - a[q]); return Math.sqrt(s2); }
            for (i = 0; i < sel.length; i++) {
                var p = sel[i].p, isSel = {};
                for (j = 0; j < sel[i].keys.length; j++) isSel[sel[i].keys[j].k] = true;
                for (j = 0; j < sel[i].keys.length; j++) {
                    var k = sel[i].keys[j].k, n = p.numKeys;
                    // two selected keys next to each other: the stretch between them runs at one steady speed
                    var leftSel = k > 1 && isSel[k - 1], rightSel = k < n && isSel[k + 1];
                    if ((k <= 1 && !rightSel) || (k >= n && !leftSel)) { ends++; continue; }
                    if (p.keyInInterpolationType(k) === HOLD || p.keyOutInterpolationType(k) === HOLD || (k > 1 && p.keyOutInterpolationType(k - 1) === HOLD)) { holds++; continue; }
                    var kp = k > 1 ? k - 1 : k, kn = k < n ? k + 1 : k;
                    var t0 = p.keyTime(kp), t1 = p.keyTime(k), t2 = p.keyTime(kn);
                    var v0 = arr(p.keyValue(kp)), v1 = arr(p.keyValue(k)), v2 = arr(p.keyValue(kn));
                    var mode;
                    if (leftSel && rightSel) mode = "avg";
                    else if (rightSel) mode = "next";
                    else if (leftSel) mode = "prev";
                    else {
                        var prevLin = p.keyOutInterpolationType(k - 1) === LIN, nextLin = p.keyInInterpolationType(k + 1) === LIN;
                        mode = (prevLin && !nextLin) ? "prev" : ((nextLin && !prevLin) ? "next" : "avg");
                    }
                    var inE = p.keyInTemporalEase(k), outE = p.keyOutTemporalEase(k), nIn = [], nOut = [], sp = [];
                    var dt1 = Math.max(1e-6, t1 - t0), dt2 = Math.max(1e-6, t2 - t1), dtA = Math.max(1e-6, t2 - t0);
                    if (inE.length === 1 && v1.length > 1) {
                        // spatial (Position): one speed along the path, always ≥ 0
                        var a1 = dist(v0, v1) / dt1, a2 = dist(v1, v2) / dt2;
                        sp.push(mode === "prev" ? a1 : (mode === "next" ? a2 : (dist(v0, v1) + dist(v1, v2)) / dtA));
                    } else {
                        for (d = 0; d < inE.length; d++) {
                            var s1 = (v1[d] - v0[d]) / dt1, s2 = (v2[d] - v1[d]) / dt2, sa = (v2[d] - v0[d]) / dtA;
                            sp.push(mode === "prev" ? s1 : (mode === "next" ? s2 : sa));
                        }
                    }
                    for (d = 0; d < inE.length; d++) {
                        nIn.push(new KeyframeEase(sp[d], Math.max(0.1, inE[d].influence)));
                        nOut.push(new KeyframeEase(sp[d], Math.max(0.1, outE[d].influence)));
                    }
                    p.setTemporalEaseAtKey(k, nIn, nOut);                        // ease first …
                    p.setInterpolationTypeAtKey(k, BEZ, BEZ);                    // … then the type (see applyKey)
                    try { p.setTemporalAutoBezierAtKey(k, false); p.setTemporalContinuousAtKey(k, true); } catch (eC) {}
                    done++;
                }
            }
            if (!done) {
                if (ends) stop("Select the keys in the middle — the first / last key has nothing on one side.");
                stop("Select some keyframes first (the ones where the motion should not stop).");
            }
            var res = { ok: true, count: done, unit: "key", note: "speed in = speed out" };
            var notes = [];
            if (ends) notes.push(ends + " first / last key" + (ends === 1 ? "" : "s") + " left as is");
            if (holds) notes.push(holds + " hold key" + (holds === 1 ? "" : "s") + " skipped");
            if (notes.length) res.msg = notes.join(" · ");
            return res;
        });
    };

    // =====================================================================
    // 3. Layer / keyframe timing
    // =====================================================================
    // --- single keyframe snapshot / restore (AE has no "move key": remove + re-add) ---
    function snapKey(p, k) {
        var o = {
            k: k, t: p.keyTime(k), v: p.keyValue(k),
            ii: p.keyInInterpolationType(k), oi: p.keyOutInterpolationType(k),
            ie: p.keyInTemporalEase(k), oe: p.keyOutTemporalEase(k)
        };
        try { o.tc = p.keyTemporalContinuous(k); o.ta = p.keyTemporalAutoBezier(k); } catch (e1) {}
        if (p.isSpatial) {
            try {
                o.it = p.keyInSpatialTangent(k); o.ot = p.keyOutSpatialTangent(k);
                o.sc = p.keySpatialContinuous(k); o.sa = p.keySpatialAutoBezier(k); o.rv = p.keyRoving(k);
            } catch (e2) {}
        }
        try { o.lab = p.keyLabel(k); } catch (e3) {}
        return o;
    }
    // order matters: setting an ease turns a key into Bezier, so ease FIRST, then the real interpolation type
    function applyKey(p, k, o) {
        try { p.setTemporalEaseAtKey(k, o.ie, o.oe); } catch (e2) {}
        try { p.setInterpolationTypeAtKey(k, o.ii, o.oi); } catch (e1) {}
        try { if (o.tc !== undefined) { p.setTemporalContinuousAtKey(k, o.tc); p.setTemporalAutoBezierAtKey(k, o.ta); } } catch (e3) {}
        if (o.it) {
            try {
                p.setSpatialTangentsAtKey(k, o.it, o.ot);
                p.setSpatialContinuousAtKey(k, o.sc); p.setSpatialAutoBezierAtKey(k, o.sa);
            } catch (e4) {}
        }
        try { if (o.lab) p.setLabelAtKey(k, o.lab); } catch (e5) {}
    }
    function layerOf(p) { return p.propertyGroup(p.propertyDepth); }

    // property ↔ path of indices from its layer (references go stale while keys move; paths don't)
    function propPath(p) {
        var path = [], q = p;
        while (q && q.propertyDepth > 0) { path.unshift(q.propertyIndex); q = q.parentProperty; }
        return path;
    }
    function propAt(layer, path) {
        var q = layer;
        for (var i = 0; i < path.length; i++) q = q.property(path[i]);
        return q;
    }
    // walk every property of a layer safely (some hidden properties throw when touched)
    function scanSelectedKeyProps(g, add) {
        var n = 0;
        try { n = g.numProperties; } catch (e0) { return; }
        for (var i = 1; i <= n; i++) {
            var p = null, type = null;
            try { p = g.property(i); type = p.propertyType; } catch (e1) { continue; }
            if (!p) continue;
            if (type === PropertyType.PROPERTY) {
                try { if (p.matchName !== "ADBE Marker" && p.canVaryOverTime && p.numKeys > 0 && p.selectedKeys.length) add(p); } catch (e2) {}
            } else scanSelectedKeyProps(p, add);
        }
    }
    // every property with selected keyframes, on any layer: [{layer, idx, path, p, order, keys:[snap…]}]
    function collectSelectedKeys(comp) {
        var out = [], seen = {};
        function add(p) {
            var ks = p.selectedKeys;
            if (!ks || !ks.length) return;
            var L = layerOf(p), path = propPath(p), id = L.index + ":" + path.join(".");
            if (seen[id]) return;
            seen[id] = true;
            var e = { layer: L, idx: L.index, path: path, p: p, order: out.length, keys: [] };
            for (var j = 0; j < ks.length; j++) e.keys.push(snapKey(p, ks[j]));
            out.push(e);
        }
        var props = comp.selectedProperties, i;
        for (i = 0; i < props.length; i++) {
            try {
                var p = props[i];
                if (p.propertyType === PropertyType.PROPERTY && p.canVaryOverTime) add(p);
            } catch (e1) {}
        }
        // AE doesn't always list every property whose keys are selected (several layers, marquee) → check every layer
        for (i = 1; i <= comp.numLayers; i++) {
            try { scanSelectedKeyProps(comp.layer(i), function (q) { try { add(q); } catch (e2) {} }); } catch (e3) {}
        }
        // stack order, then property order — predictable for Down / Up
        out.sort(function (a, b) { return (a.idx - b.idx) || (a.path.join(".") < b.path.join(".") ? -1 : 1); });
        for (i = 0; i < out.length; i++) out[i].order = i;
        return out;
    }
    // move a property's keys, each to its own new time
    function moveKeysEach(p, keys, times) {
        var i, same = true;
        for (i = 0; i < keys.length; i++) if (Math.abs(times[i] - keys[i].t) > 1e-9) { same = false; break; }
        if (same) return;
        var order = [];
        for (i = 0; i < keys.length; i++) order.push(i);
        order.sort(function (a, b) { return keys[b].k - keys[a].k; });
        for (i = 0; i < order.length; i++) p.removeKey(keys[order[i]].k);
        for (i = 0; i < keys.length; i++) p.setValueAtTime(times[i], keys[i].v);
        for (i = 0; i < keys.length; i++) {
            var k = p.nearestKeyIndex(times[i]);
            applyKey(p, k, keys[i]);
            try { p.setSelectedAtKey(k, true); } catch (eS) {}
        }
        for (i = 0; i < keys.length; i++) {
            if (keys[i].rv) { try { p.setRovingAtKey(p.nearestKeyIndex(times[i]), true); } catch (eR) {} }
        }
    }
    function moveKeys(p, keys, d, noSelect) {
        if (Math.abs(d) < 1e-9) return;
        var order = keys.slice(0).sort(function (a, b) { return b.k - a.k; });
        for (var i = 0; i < order.length; i++) p.removeKey(order[i].k);           // originals out (high → low)
        for (i = 0; i < keys.length; i++) p.setValueAtTime(keys[i].t + d, keys[i].v); // re-add at new times
        for (i = 0; i < keys.length; i++) {
            var k = p.nearestKeyIndex(keys[i].t + d);
            applyKey(p, k, keys[i]);
            if (!noSelect) { try { p.setSelectedAtKey(k, true); } catch (eS) {} }
        }
        for (i = 0; i < keys.length; i++) {
            if (keys[i].rv) { try { p.setRovingAtKey(p.nearestKeyIndex(keys[i].t + d), true); } catch (eR) {} }
        }
    }
    // Unit picks itself from the selection:
    //   keys on several layers → each layer's keys move as one block
    //   one layer, several properties → each property's keys move as one block
    //   one property → each key moves on its own (spreads the keys by Gap)
    function offsetSelectedKeys(comp, entries, order, step, g, fromCTI) {
        var i, j, e, seen = {}, nLayers = 0;
        for (i = 0; i < entries.length; i++) if (!seen[entries[i].idx]) { seen[entries[i].idx] = true; nLayers++; }
        var unit = nLayers > 1 ? "layer" : (entries.length > 1 ? "property" : "key");
        if (unit === "key" && !step) unit = "property"; // Align on one property: move its keys as one block
        if (entries[0].layer.locked && nLayers === 1) stop("Unlock the layer whose keyframes you selected.");

        // groups: { sort, minT, locked, members:[{e, ki}] }
        var groups = [], map = {};
        for (i = 0; i < entries.length; i++) {
            e = entries[i];
            if (unit === "key") {
                for (j = 0; j < e.keys.length; j++) groups.push({ sort: e.keys[j].t, minT: e.keys[j].t, locked: e.layer.locked, members: [{ e: e, ki: j }] });
                continue;
            }
            var id = unit === "layer" ? "L" + e.idx : "P" + i;
            if (!map[id]) {
                map[id] = { sort: unit === "layer" ? e.idx : e.order, minT: Infinity, locked: e.layer.locked, members: [] };
                groups.push(map[id]);
            }
            for (j = 0; j < e.keys.length; j++) {
                map[id].members.push({ e: e, ki: j });
                map[id].minT = Math.min(map[id].minT, e.keys[j].t);
            }
        }
        groups.sort(function (a, b) { return a.sort - b.sort; });
        if (order === "desc") groups.reverse();
        // start point: Down / Random = the TOP layer's (or property's) first selected key, Up = the BOTTOM one's;
        // one property (each key on its own) = the earliest key. Align: the CTI
        var fd = comp.frameDuration, t0 = Infinity, slot = 0, moved = 0, nKeys = 0;
        for (i = 0; i < groups.length; i++) {
            if (groups[i].locked) continue;
            if (unit === "key") t0 = Math.min(t0, groups[i].minT);
            else { t0 = groups[i].minT; break; }
        }
        if (t0 === Infinity) stop("Unlock the layers whose keyframes you selected.");
        if (order === "random") shuffle(groups);
        if (fromCTI) t0 = Math.round(comp.time / fd) * fd;

        // new time for every selected key
        for (i = 0; i < entries.length; i++) {
            entries[i].times = [];
            for (j = 0; j < entries[i].keys.length; j++) entries[i].times.push(entries[i].keys[j].t);
        }
        for (i = 0; i < groups.length; i++) {
            var grp = groups[i];
            if (grp.locked) continue;
            var d = (t0 + Math.floor(slot / g) * step * fd) - grp.minT;
            for (j = 0; j < grp.members.length; j++) {
                var m = grp.members[j];
                m.e.times[m.ki] = m.e.keys[m.ki].t + d;
                nKeys++;
            }
            slot++; moved++;
        }
        var failed = 0;
        for (i = 0; i < entries.length; i++) {
            var en = entries[i];
            if (en.layer.locked) continue;
            try {
                moveKeysEach(propAt(comp.layer(en.idx), en.path), en.keys, en.times); // fresh reference every time
            } catch (eMv) { failed++; }
        }
        if (failed === entries.length) stop("Couldn't move the selected keyframes.");
        var res = { ok: true, count: moved, unit: unit, unitPl: unit === "property" ? "properties" : unit + "s",
                    note: nKeys + " keyframe" + (nKeys === 1 ? "" : "s") + " · by " + unit };
        if (failed) res.msg = failed + " propert" + (failed === 1 ? "y" : "ies") + " couldn't be moved";
        return res;
    }

    // Keyframes selected → keyframes move (per layer, as a block). Otherwise → layers move.
    // fromCTI: start at the current time instead of the top / bottom layer (used by Align)
    API.offset = function (order, gapFrames, everyN, fromCTI) {
        var lbl = order === "desc" ? "Stagger Up" : (order === "random" ? "Random" : (fromCTI ? "Align to CTI" : (gapFrames ? "Stagger Down" : "Align to top layer")));
        return run(lbl, function () {
            var comp = getComp();
            var keyEntries = collectSelectedKeys(comp);
            if (keyEntries.length) return offsetSelectedKeys(comp, keyEntries, order, gapFrames || 0, Math.max(1, Math.round(everyN || 1)), fromCTI);
            var ls = byIndex(getSel(comp, 1));
            if (order === "desc") ls.reverse();
            // start point: Down / Random = where the TOP selected layer starts, Up = where the BOTTOM one starts
            var fd = comp.frameDuration, t0 = Infinity;
            for (var a = 0; a < ls.length; a++) if (!ls[a].locked) { t0 = ls[a].inPoint; break; }
            if (t0 === Infinity) stop("Select unlocked layers.");
            if (order === "random") shuffle(ls);
            if (fromCTI) t0 = comp.time;
            var g = Math.max(1, Math.round(everyN || 1));
            var step = gapFrames || 0, moved = 0, slot = 0;
            for (var i = 0; i < ls.length; i++) {
                var L = ls[i];
                if (L.locked) continue;
                var target = t0 + Math.floor(slot / g) * step * fd;
                L.startTime += target - L.inPoint;
                slot++; moved++;
            }
            if (!moved) stop("Select unlocked layers.");
            return { ok: true, count: moved };
        });
    };
    API.align = function () { return API.offset("asc", 0, 1, true); };
    API.random = function (gapFrames, everyN) {
        return API.offset("random", (gapFrames === undefined || gapFrames === null) ? 1 : gapFrames, everyN || 1);
    };

    // =====================================================================
    // 4·6·7. Spread values / Reorder stack
    // =====================================================================
    var PROP_KEYS = ["x", "y", "z", "rot", "scale", "opacity"];
    var PROP_SHORT = ["X", "Y", "Z", "ROT", "SCL", "OPA"];
    var PROP_FULL = ["X Position", "Y Position", "Z Position", "Rotation", "Scale", "Opacity"];
    var PROP_KO = ["X 위치", "Y 위치", "Z 위치", "회전", "스케일", "불투명도"];
    var PMATCH = { rot: "ADBE Rotate Z", scale: "ADBE Scale", opacity: "ADBE Opacity" };

    function propName(key) { for (var i = 0; i < PROP_KEYS.length; i++) if (PROP_KEYS[i] === key) return PROP_FULL[i]; return key; }

    function getVal(L, key, t) {
        if (key === "x") return getPos(L, 0, t);
        if (key === "y") return getPos(L, 1, t);
        if (key === "z") return getPos(L, 2, t);
        var m = PMATCH[key];
        if (!m) stop("Unknown property: " + key);
        var p = tr(L).property(m);
        if (!p) return null;
        return copy(p.valueAtTime(t, false));
    }
    function setVal(L, key, v, t) {
        if (key === "x") { setPos(L, 0, v, t); return; }
        if (key === "y") { setPos(L, 1, v, t); return; }
        if (key === "z") { setPos(L, 2, v, t); return; }
        setProp(tr(L).property(PMATCH[key]), v, t);
    }
    function scalar(v) { return typeof v === "number" ? v : v[0]; }

    // order "asc": values grow from the top layer down (top = smallest) · "desc": top = largest
    // step (optional): a fixed gap instead of min → max. base "small": the smallest current value stays and the rest
    // go up from it · "large": the largest stays and the rest go down from it.
    API.distribute = function (key, order, step, base) {
        var hasStep = (typeof step === "number" && !isNaN(step));
        base = base === "large" ? "large" : "small";
        var gap = hasStep ? Math.abs(step) : 0;
        var lbl = "Spread " + propName(key) + (order === "desc" ? " · descending" : " · ascending") + (hasStep ? " · step " + gap + " from the " + (base === "large" ? "largest" : "smallest") : "");
        return run(lbl, function () {
            var comp = getComp(), t = comp.time;
            var ls = byIndex(unlocked(getSel(comp, 2)));
            var i, j, d;
            if (key === "z") {
                for (i = 0; i < ls.length; i++)
                    if (!ls[i].threeDLayer) stop("Z needs the 3D switch on for every selected layer.");
            }
            var items = [];
            for (i = 0; i < ls.length; i++) {
                var v = getVal(ls[i], key, t);
                if (v !== null && v !== undefined) items.push({ l: ls[i], v: v });
            }
            if (items.length < 2) stop("Select at least 2 unlocked layers that have " + propName(key) + ".");
            var n = items.length, isNum = typeof items[0].v === "number", nv;
            var dims = isNum ? 1 : items[0].v.length;
            for (j = 1; j < n; j++) if (!isNum) dims = Math.min(dims, items[j].v.length);
            var los = [], his = [];
            for (d = 0; d < dims; d++) {
                var v0 = isNum ? items[0].v : items[0].v[d];
                los[d] = his[d] = v0;
                for (j = 1; j < n; j++) { var vj = isNum ? items[j].v : items[j].v[d]; los[d] = Math.min(los[d], vj); his[d] = Math.max(his[d], vj); }
            }
            for (j = 0; j < n; j++) {
                var r = order === "desc" ? (n - 1 - j) : j;               // rank from the smallest (0) to the largest (n-1)
                var out = [];
                for (d = 0; d < dims; d++) {
                    if (!hasStep) out[d] = los[d] + (his[d] - los[d]) * r / (n - 1);
                    else if (base === "large") out[d] = his[d] - gap * (n - 1 - r);
                    else out[d] = los[d] + gap * r;
                }
                if (isNum) setVal(items[j].l, key, out[0], t);
                else { nv = copy(items[j].v); for (d = 0; d < dims; d++) nv[d] = out[d]; setVal(items[j].l, key, nv, t); }
            }
            return { ok: true, count: n, note: order === "desc" ? "top = largest" : "top = smallest" };
        });
    };


    API.sort = function (key, order) {
        return run("Reorder by " + propName(key) + (order === "desc" ? " · max on top" : " · min on top"), function () {
            var comp = getComp(), t = comp.time, ls = getSel(comp, 2);
            var top = Infinity, data = [], i;
            for (i = 0; i < ls.length; i++) {
                var L = ls[i];
                if (L.locked) stop("Locked layers can't be reordered: " + L.name);
                if (L.index < top) top = L.index;
                var v = getVal(L, key, t);
                data.push({ l: L, v: (v === null || v === undefined) ? 0 : scalar(v), i: L.index });
            }
            data.sort(function (a, b) {
                var d = order === "desc" ? b.v - a.v : a.v - b.v;
                return d !== 0 ? d : a.i - b.i;
            });
            var anchor = top > 1 ? comp.layer(top - 1) : null;
            for (var j = 0; j < data.length; j++) {
                var cur = data[j].l;
                if (j === 0) { if (anchor) cur.moveAfter(anchor); else cur.moveToBeginning(); }
                else cur.moveAfter(data[j - 1].l);
            }
            return { ok: true, count: data.length };
        });
    };

    // =====================================================================
    // 5. Text fix
    // =====================================================================
    function findCmd(names, fallback) {
        for (var i = 0; i < names.length; i++) {
            try { var id = app.findMenuCommandId(names[i]); if (id) return id; } catch (e) {}
        }
        return fallback;
    }

    // bake a scale into the text itself. Mixed text (several fonts / sizes) is scaled run by run, so every part keeps
    // its own font and size (AE 24.3+ character ranges); older AE: one value for the whole text, as before.
    function scaleDoc(doc, k, ratio) {
        var xs = Math.abs(ratio - 1) > 1e-4;
        if (!scaleDocRuns(doc, k, ratio, xs)) {
            doc.fontSize = doc.fontSize * k;
            try { if (doc.applyStroke) doc.strokeWidth = doc.strokeWidth * k; } catch (e1) {}
            try { if (!doc.autoLeading) doc.leading = doc.leading * k; } catch (e2) {}
            try { if (doc.baselineShift) doc.baselineShift = doc.baselineShift * k; } catch (e6) {}
            if (xs) { try { doc.horizontalScale = doc.horizontalScale * ratio; } catch (e3) {} }
        }
        try {
            if (doc.boxText) {
                var bs = doc.boxTextSize; doc.boxTextSize = [bs[0] * k * ratio, bs[1] * k];
                try { var bp = doc.boxTextPos; doc.boxTextPos = [bp[0] * k * ratio, bp[1] * k]; } catch (e5) {}
            }
        } catch (e4) {}
    }
    // per-character scaling; false = not possible here (old AE) → caller uses the whole-text way
    function scaleDocRuns(doc, k, ratio, xs) {
        var n = 0, i;
        try { n = doc.text.length; } catch (e0) { return false; }
        if (!n) return false;
        try { if (typeof doc.characterRange !== "function") return false; } catch (e1) { return false; }
        function rd(cr, key) { try { var v = cr[key]; return (typeof v === "number") ? v : null; } catch (e) { return null; } }
        function rdb(cr, key) { try { return !!cr[key]; } catch (e) { return false; } }
        try {
            // 1) read every character first (ranges see the document change as we write)
            var A = [];
            for (i = 0; i < n; i++) {
                var cr = doc.characterRange(i, i + 1);
                var c = { size: rd(cr, "fontSize"), stroke: rd(cr, "strokeWidth"), lead: rd(cr, "leading"), autoLead: rdb(cr, "autoLeading"),
                          base: rd(cr, "baselineShift"), hs: rd(cr, "horizontalScale") };
                if (c.size === null) return false;
                A.push(c);
            }
            // 2) write run by run (equal neighbours share one range)
            var start = 0;
            for (i = 1; i <= n; i++) {
                var p = A[start], q = A[i];
                var same = q && q.size === p.size && q.stroke === p.stroke && q.lead === p.lead && q.autoLead === p.autoLead && q.base === p.base && q.hs === p.hs;
                if (same) continue;
                var R = doc.characterRange(start, i);
                R.fontSize = p.size * k;
                if (p.stroke !== null && p.stroke > 0) { try { R.strokeWidth = p.stroke * k; } catch (eS) {} }
                if (!p.autoLead && p.lead !== null) { try { R.leading = p.lead * k; } catch (eL) {} }
                if (p.base) { try { R.baselineShift = p.base * k; } catch (eB) {} }
                if (xs && p.hs !== null) { try { R.horizontalScale = p.hs * ratio; } catch (eH) {} }
                start = i;
            }
            return true;
        } catch (e) { return false; }
    }

    function contentCenter(L, t) {
        var r = L.sourceRectAtTime(t, false);
        return [r.left + r.width / 2, r.top + r.height / 2];
    }

    function normalizeText(L, t) {
        if (L.locked) return "skip";
        var T = tr(L), sp = T.property("ADBE Scale");
        if (sp.numKeys > 0) return "scaleKeyed";
        var s = sp.value, ax = Math.abs(s[0]) / 100, ay = Math.abs(s[1]) / 100;
        if (ax < 1e-6 || ay < 1e-6) return "skip";

        // 1) where the text visually sits right now (parent space)
        var cc = contentCenter(L, t);
        var before = toParent(L, t, cc[0], cc[1]);

        // 2) bake scale into the font
        if (Math.abs(ax - 1) > 1e-6 || Math.abs(ay - 1) > 1e-6) {
            var ratio = ax / ay;
            var st = L.property("ADBE Text Properties").property("ADBE Text Document");
            var doc;
            if (st.numKeys > 0) {
                for (var k = 1; k <= st.numKeys; k++) { doc = st.keyValue(k); scaleDoc(doc, ay, ratio); st.setValueAtKey(k, doc); }
            } else { doc = st.value; scaleDoc(doc, ay, ratio); st.setValue(doc); }
            var ns = [s[0] < 0 ? -100 : 100, s[1] < 0 ? -100 : 100];
            if (s.length > 2) ns.push(s[2]);
            sp.setValue(ns);
        }

        // 3) anchor → new content center, position → old visual center
        var nc = contentCenter(L, t);
        var ap = T.property("ADBE Anchor Point");
        var a = ap.valueAtTime(t, false);
        offsetProp(ap, [nc[0] - a[0], nc[1] - a[1]]);
        offsetPosition(L, [before[0] - getPos(L, 0, t), before[1] - getPos(L, 1, t)]);
        return "done";
    }

    API.text = function () {
        return run("Text Fix", function () {
            var comp = getComp(), t = comp.time, ls = getSel(comp, 1);
            var texts = [], others = [], i, j;
            for (i = 0; i < ls.length; i++) (isText(ls[i]) ? texts : others).push(ls[i]);

            if (others.length) {
                for (i = 0; i < texts.length; i++) texts[i].selected = false;
                var id = findCmd(["Convert to Editable Text", "편집 가능한 텍스트로 변환"], 3799);
                try { app.executeCommand(id); } catch (eCmd) {}
                var after = comp.selectedLayers;
                for (i = 0; i < after.length; i++) {
                    if (!isText(after[i])) continue;
                    var dup = false;
                    for (j = 0; j < texts.length; j++) if (texts[j].index === after[i].index) { dup = true; break; }
                    if (!dup) texts.push(after[i]);
                }
            }
            if (!texts.length) stop("Select a text layer or a Photoshop text layer.");

            var done = 0, keyed = [];
            for (i = 0; i < texts.length; i++) {
                var r = normalizeText(texts[i], t);
                if (r === "done") done++;
                else if (r === "scaleKeyed") keyed.push(texts[i].name);
            }
            for (i = 0; i < texts.length; i++) texts[i].selected = true;
            var res = { ok: true, count: done };
            if (keyed.length) res.msg = "skipped (scale keyed): " + keyed.join(", ");
            return res;
        });
    };

    // =====================================================================
    // 5b. Scale 100% — bake layer scale into text / shape geometry (same look, same position)
    // =====================================================================
    var BAKE_PT = { // 2D points / sizes → × (sx, sy)
        "ADBE Vector Rect Size": 1, "ADBE Vector Rect Position": 1, "ADBE Vector Ellipse Size": 1,
        "ADBE Vector Ellipse Position": 1, "ADBE Vector Star Position": 1, "ADBE Vector Anchor": 1,
        "ADBE Vector Position": 1, "ADBE Vector Repeater Anchor": 1, "ADBE Vector Repeater Position": 1,
        "ADBE Vector Grad Start Pt": 1, "ADBE Vector Grad End Pt": 1
    };
    var BAKE_LEN = { // distances → × s
        "ADBE Vector Rect Roundness": 1, "ADBE Vector Star Inner Radius": 1, "ADBE Vector Star Outer Radius": 1,
        "ADBE Vector Stroke Width": 1, "ADBE Vector Stroke Offset": 1, "ADBE Vector Offset Amount": 1,
        "ADBE Vector RoundCorner Radius": 1, "ADBE Vector Zigzag Size": 1, "ADBE Vector Roughen Size": 1,
        "ADBE Mask Feather": 2, "ADBE Mask Offset": 1
    };
    function bakeVal(v, kind, sx, sy, s) {
        if (kind === "path") {
            var mp = function (a) { var r = []; for (var i = 0; i < a.length; i++) r.push([a[i][0] * sx, a[i][1] * sy]); return r; };
            v.vertices = mp(v.vertices); v.inTangents = mp(v.inTangents); v.outTangents = mp(v.outTangents);
            return v;
        }
        if (kind === "pt") { var o = v.slice(0); o[0] *= sx; o[1] *= sy; return o; }
        if (kind === "feather") { var f = v.slice(0); f[0] *= sx; f[1] *= sy; return f; }
        return (v instanceof Array) ? (function () { var a = v.slice(0); for (var i = 0; i < a.length; i++) a[i] *= s; return a; })() : v * s;
    }
    function bakeProp(p, kind, sx, sy, s, note) {
        try {
            if (p.expressionEnabled && p.expression) note.expr = true;
            if (p.numKeys > 0) { for (var k = 1; k <= p.numKeys; k++) p.setValueAtKey(k, bakeVal(p.keyValue(k), kind, sx, sy, s)); }
            else p.setValue(bakeVal(p.value, kind, sx, sy, s));
        } catch (e) { note.fail = true; }
    }
    function bakeTree(g, sx, sy, s, note) {
        for (var i = 1; i <= g.numProperties; i++) {
            var p = g.property(i), mn = p.matchName;
            if (p.propertyType === PropertyType.PROPERTY) {
                if (mn === "ADBE Vector Shape" || mn === "ADBE Mask Shape") bakeProp(p, "path", sx, sy, s, note);
                else if (BAKE_PT[mn]) bakeProp(p, "pt", sx, sy, s, note);
                else if (mn === "ADBE Mask Feather") bakeProp(p, "feather", sx, sy, s, note);
                else if (BAKE_LEN[mn] || mn.indexOf("ADBE Vector Stroke Dash") === 0 || mn.indexOf("ADBE Vector Stroke Gap") === 0) bakeProp(p, "len", sx, sy, s, note);
                else if (mn === "ADBE Vector Rotation" || mn === "ADBE Vector Repeater Rotation") {
                    try { if (Math.abs(sx - sy) > 1e-6 && (p.numKeys || Math.abs(p.value) > 1e-6)) note.approx = true; } catch (eR) {}
                }
            } else bakeTree(p, sx, sy, s, note);
        }
    }

    // result: "done" | "scaleKeyed" | "same" | "skip"
    function bakeLayerScale(comp, L, t, note) {
        if (L.locked) return "skip";
        var text = isText(L), shape = !!shapeRoot(L);
        if (!text && !shape) return "skip";
        var T = tr(L), sp = T.property("ADBE Scale");
        if (sp.numKeys > 0) return "scaleKeyed";
        var sv = sp.value, sx = Math.abs(sv[0]) / 100, sy = Math.abs(sv[1]) / 100;
        if (sx < 1e-6 || sy < 1e-6) return "skip";
        if (Math.abs(sx - 1) < 1e-6 && Math.abs(sy - 1) < 1e-6) return "same";
        var s = Math.sqrt(sx * sy), i;

        // children inherit this layer's scale → detach, re-attach with jump afterwards (they keep their look)
        var kids = [];
        for (i = 1; i <= comp.numLayers; i++) { var c = comp.layer(i); if (c.parent && c.parent.index === L.index) { kids.push(c); c.parent = null; } }

        var ap = T.property("ADBE Anchor Point");
        if (text) {
            var cc = contentCenter(L, t), a0 = ap.valueAtTime(t, false);
            var off = [(cc[0] - a0[0]) * sx, (cc[1] - a0[1]) * sy];   // anchor → content center, in new units
            var st = L.property("ADBE Text Properties").property("ADBE Text Document"), doc;
            if (st.numKeys > 0) { for (var k = 1; k <= st.numKeys; k++) { doc = st.keyValue(k); scaleDoc(doc, sy, sx / sy); st.setValueAtKey(k, doc); } }
            else { doc = st.value; scaleDoc(doc, sy, sx / sy); st.setValue(doc); }
            var nc = contentCenter(L, t);
            // keep anchor → content offset (scaled) so the text stays exactly where it was
            var a1 = [nc[0] - off[0], nc[1] - off[1]];
            offsetProp(ap, [a1[0] - a0[0], a1[1] - a0[1]]);
        } else {
            bakeTree(shapeRoot(L), sx, sy, s, note);
            scaleVec2(ap, sx, sy);                                       // anchor scales with the geometry
        }
        try { bakeTree(L.property("ADBE Mask Parade"), sx, sy, s, note); } catch (eM) {}
        try { if (L.property("ADBE Effect Parade").numProperties || hasLayerStyles(L)) note.fx = true; } catch (eF) {}

        var ns = [sv[0] < 0 ? -100 : 100, sv[1] < 0 ? -100 : 100];
        if (sv.length > 2) ns.push(sv[2]);
        sp.setValue(ns);
        for (i = 0; i < kids.length; i++) { try { kids[i].setParentWithJump(L); } catch (eP) { try { kids[i].parent = L; } catch (eP2) {} } }
        return "done";
    }

    // ---- rotation → 0° for shape layers (same look): x' = R·x, anchor' = R·anchor ----
    function rotVal(v, kind, c, s, deg) {
        if (kind === "path") {
            var m = function (a) { var r = []; for (var i = 0; i < a.length; i++) r.push([a[i][0] * c - a[i][1] * s, a[i][0] * s + a[i][1] * c]); return r; };
            v.vertices = m(v.vertices); v.inTangents = m(v.inTangents); v.outTangents = m(v.outTangents);
            return v;
        }
        if (kind === "pt") { var o = v.slice(0), x = v[0], y = v[1]; o[0] = x * c - y * s; o[1] = x * s + y * c; return o; }
        if (kind === "swap") { var w = v.slice(0); w[0] = v[1]; w[1] = v[0]; return w; }
        return v + deg; // "add"
    }
    function rotProp(p, kind, c, s, deg, note) {
        if (!p) return;
        try {
            if (p.expressionEnabled && p.expression) note.expr = true;
            if (p.numKeys > 0) { for (var k = 1; k <= p.numKeys; k++) p.setValueAtKey(k, rotVal(p.keyValue(k), kind, c, s, deg)); }
            else p.setValue(rotVal(p.value, kind, c, s, deg));
        } catch (e) { note.fail = true; }
    }
    function isSquare(p) {
        try {
            if (p.numKeys > 0) { for (var k = 1; k <= p.numKeys; k++) { var v = p.keyValue(k); if (Math.abs(v[0] - v[1]) > 1e-3) return false; } return true; }
            return Math.abs(p.value[0] - p.value[1]) < 1e-3;
        } catch (e) { return false; }
    }
    // gradient points / repeater offsets inside a fill, stroke or repeater (not inside groups)
    function rotLoose(g, c, s, deg, note) {
        for (var i = 1; i <= g.numProperties; i++) {
            var p = g.property(i), mn = p.matchName;
            if (p.propertyType === PropertyType.PROPERTY) {
                if (mn === "ADBE Vector Grad Start Pt" || mn === "ADBE Vector Grad End Pt" ||
                    mn === "ADBE Vector Repeater Anchor" || mn === "ADBE Vector Repeater Position") rotProp(p, "pt", c, s, deg, note);
            } else rotLoose(p, c, s, deg, note);
        }
    }
    // can this group's content be rotated point-by-point (so its own Rotation stays as it is)?
    function uniformScale(p) {
        try {
            if (p.numKeys > 0) { for (var k = 1; k <= p.numKeys; k++) { var v = p.keyValue(k); if (Math.abs(v[0] - v[1]) > 1e-6) return false; } return true; }
            return Math.abs(p.value[0] - p.value[1]) < 1e-6;
        } catch (e) { return false; }
    }
    function isZero(p) {
        try { if (!p) return true; if (p.numKeys > 0) return false; return Math.abs(p.value) < 1e-9; } catch (e) { return true; }
    }
    function groupDeepOK(grp, mult90) {
        var T = grp.property("ADBE Vector Transform Group");
        if (!uniformScale(T.property("ADBE Vector Scale")) || !isZero(T.property("ADBE Vector Skew"))) return false;
        return contentsDeepOK(grp.property("ADBE Vectors Group"), mult90);
    }
    function contentsDeepOK(g, mult90) {
        for (var i = 1; i <= g.numProperties; i++) {
            var p = g.property(i), mn = p.matchName;
            if (mn === "ADBE Vector Group") { if (!groupDeepOK(p, mult90)) return false; }
            else if (mn === "ADBE Vector Shape - Rect") { if (!mult90) return false; }
            else if (mn === "ADBE Vector Shape - Ellipse") { if (!mult90 && !isSquare(p.property("ADBE Vector Ellipse Size"))) return false; }
            else if (mn === "ADBE Vector Filter - Repeater") {
                try { if (!uniformScale(p.property("ADBE Vector Repeater Transform").property("ADBE Vector Repeater Scale"))) return false; } catch (e) {}
            }
        }
        return true;
    }
    // rotate content by R. Groups keep their own Rotation: their position / anchor and every point inside turn instead.
    // A group that can't be rotated point-by-point (tilted rect / ellipse, uneven scale, skew) takes the rotation on its transform.
    function rotContents(g, c, s, deg, mult90, odd90, note, isRoot) {
        for (var i = 1; i <= g.numProperties; i++) {
            var p = g.property(i), mn = p.matchName;
            if (mn === "ADBE Vector Group") {
                var GT = p.property("ADBE Vector Transform Group");
                rotProp(GT.property("ADBE Vector Position"), "pt", c, s, deg, note);
                if (groupDeepOK(p, mult90)) {
                    rotProp(GT.property("ADBE Vector Anchor"), "pt", c, s, deg, note);
                    rotContents(p.property("ADBE Vectors Group"), c, s, deg, mult90, odd90, note, false);
                } else {
                    rotProp(GT.property("ADBE Vector Rotation"), "add", c, s, deg, note);   // exact fallback
                    note.groupRot = (note.groupRot || 0) + 1;
                }
            } else if (mn === "ADBE Vector Shape - Group") {
                rotProp(p.property("ADBE Vector Shape"), "path", c, s, deg, note);
            } else if (mn === "ADBE Vector Shape - Rect" || mn === "ADBE Vector Shape - Ellipse") {
                var isRect = mn === "ADBE Vector Shape - Rect";
                var size = p.property(isRect ? "ADBE Vector Rect Size" : "ADBE Vector Ellipse Size");
                rotProp(p.property(isRect ? "ADBE Vector Rect Position" : "ADBE Vector Ellipse Position"), "pt", c, s, deg, note);
                if (odd90) rotProp(size, "swap", c, s, deg, note);
                else if (!mult90 && !(isSquare(size) && !isRect)) note.rotApprox = true; // only reachable at the top level
            } else if (mn === "ADBE Vector Shape - Star") {
                rotProp(p.property("ADBE Vector Star Position"), "pt", c, s, deg, note);
                rotProp(p.property("ADBE Vector Star Rotation"), "add", c, s, deg, note);
            } else {
                rotLoose(p, c, s, deg, note);
            }
        }
    }

    function bakeShapeRotation(comp, L, t, note) {
        if (L.locked || !shapeRoot(L) || L.threeDLayer) return "skip";
        var rp = tr(L).property("ADBE Rotate Z");
        if (rp.numKeys > 0) return "rotKeyed";
        var deg = rp.value;
        if (Math.abs(deg) < 1e-6) return "same";
        var rad = deg * Math.PI / 180, c = Math.cos(rad), s = Math.sin(rad), i;
        var q = deg / 90, mult90 = Math.abs(q - Math.round(q)) < 1e-6, odd90 = mult90 && (Math.round(q) % 2 !== 0);

        var kids = [];
        for (i = 1; i <= comp.numLayers; i++) { var ch = comp.layer(i); if (ch.parent && ch.parent.index === L.index) { kids.push(ch); ch.parent = null; } }

        rotContents(shapeRoot(L), c, s, deg, mult90, odd90, note, true);
        // masks live in layer space too
        try {
            var mp = L.property("ADBE Mask Parade");
            for (i = 1; i <= mp.numProperties; i++) rotProp(mp.property(i).property("ADBE Mask Shape"), "path", c, s, deg, note);
        } catch (eM) {}
        rotProp(tr(L).property("ADBE Anchor Point"), "pt", c, s, deg, note);
        rp.setValue(0);
        for (i = 0; i < kids.length; i++) { try { kids[i].setParentWithJump(L); } catch (eP) { try { kids[i].parent = L; } catch (eP2) {} } }
        return "done";
    }

    API.bakeScale = function (withRotation) {
        if (withRotation === undefined) withRotation = true;
        return run(withRotation ? "Scale 100% · 0°" : "Scale 100%", function () {
            var comp = getComp(), t = comp.time, ls = getSel(comp, 1), done = 0, keyed = [], rotKeyed = [], textRot = 0, other = 0, i;
            var note = {};
            for (i = 0; i < ls.length; i++) {
                var L = ls[i], changed = false;
                var r = bakeLayerScale(comp, L, t, note);
                if (r === "done") changed = true;
                else if (r === "scaleKeyed") keyed.push(L.name);
                else if (r === "skip") { other++; continue; }
                if (withRotation) {
                    if (shapeRoot(L)) {
                        var rr2 = bakeShapeRotation(comp, L, t, note);
                        if (rr2 === "done") changed = true;
                        else if (rr2 === "rotKeyed") rotKeyed.push(L.name);
                    } else if (isText(L)) {
                        try { if (Math.abs(tr(L).property("ADBE Rotate Z").value) > 1e-6) textRot++; } catch (eT) {}
                    }
                }
                if (changed) done++;
            }
            if (!done && !keyed.length && !rotKeyed.length) {
                if (other && other === ls.length) stop("Select text or shape layers (footage, images and precomps can't be baked).");
                stop("Already at 100%" + (withRotation ? " and 0°." : "."));
            }
            var msgs = [];
            if (keyed.length) msgs.push("skipped (scale keyed): " + keyed.join(", "));
            if (rotKeyed.length) msgs.push("rotation kept (keyed): " + rotKeyed.join(", "));
            if (textRot) msgs.push("text rotation kept (text can't hold rotation inside)");
            if (other) msgs.push(other + " non-vector layer" + (other === 1 ? "" : "s") + " skipped");
            if (note.rotApprox) msgs.push("a loose rectangle / ellipse at the top level can't tilt — group it first for an exact result");
            if (note.groupRot) msgs.push(note.groupRot + " group" + (note.groupRot === 1 ? "" : "s") + " took the rotation (rectangle / ellipse, uneven scale or skew inside)");
            if (note.approx) msgs.push("uneven scale on rotated groups is approximate");
            if (note.expr) msgs.push("expressions were not rescaled");
            if (note.fx) msgs.push("effects / layer styles keep their pixel sizes");
            if (note.fail) msgs.push("some properties could not be rescaled");
            var res = { ok: true, count: done };
            if (msgs.length) res.msg = msgs.join(" · ");
            return res;
        });
    };

    // =====================================================================
    // 8. Reveal (precomp frame = mask)
    // =====================================================================
    // --- transform snapshot / restore (keeps keyframes, eases, tangents, expressions) ---
    function snapProp(p) {
        var d = { expr: "", exprOn: false };
        try { d.expr = p.expression; d.exprOn = p.expressionEnabled; } catch (e) {}
        if (p.numKeys === 0) { d.value = copy(p.value); return d; }
        d.keys = [];
        for (var k = 1; k <= p.numKeys; k++) {
            var o = {
                t: p.keyTime(k), v: copy(p.keyValue(k)),
                ii: p.keyInInterpolationType(k), oi: p.keyOutInterpolationType(k),
                ie: p.keyInTemporalEase(k), oe: p.keyOutTemporalEase(k)
            };
            try { o.tc = p.keyTemporalContinuous(k); o.ta = p.keyTemporalAutoBezier(k); } catch (e1) {}
            if (p.isSpatial) {
                try {
                    o.it = p.keyInSpatialTangent(k); o.ot = p.keyOutSpatialTangent(k);
                    o.sc = p.keySpatialContinuous(k); o.sa = p.keySpatialAutoBezier(k); o.rv = p.keyRoving(k);
                } catch (e2) {}
            }
            d.keys.push(o);
        }
        return d;
    }
    function clearProp(p) {
        try { if (p.expression !== "") p.expression = ""; } catch (e) {}
        while (p.numKeys > 0) p.removeKey(1);
    }
    function applySnap(p, d, map) {
        clearProp(p);
        var k, o;
        if (!d.keys) {
            p.setValue(map ? map(d.value) : d.value);
        } else {
            var times = [], vals = [];
            for (k = 0; k < d.keys.length; k++) { times.push(d.keys[k].t); vals.push(map ? map(d.keys[k].v) : d.keys[k].v); }
            p.setValuesAtTimes(times, vals);
            for (k = 1; k <= d.keys.length; k++) {
                o = d.keys[k - 1];
                try { p.setTemporalEaseAtKey(k, o.ie, o.oe); } catch (e2) {}          // ease first (it forces Bezier)…
                try { p.setInterpolationTypeAtKey(k, o.ii, o.oi); } catch (e1) {}     // …then the real type
                try { if (o.tc !== undefined) { p.setTemporalContinuousAtKey(k, o.tc); p.setTemporalAutoBezierAtKey(k, o.ta); } } catch (e3) {}
                if (o.it) {
                    try {
                        p.setSpatialTangentsAtKey(k, o.it, o.ot);
                        p.setSpatialContinuousAtKey(k, o.sc); p.setSpatialAutoBezierAtKey(k, o.sa);
                    } catch (e4) {}
                }
            }
            for (k = 1; k <= d.keys.length; k++) { if (d.keys[k - 1].rv) { try { p.setRovingAtKey(k, true); } catch (e5) {} } }
        }
        if (d.expr) { try { p.expression = d.expr; p.expressionEnabled = d.exprOn; } catch (e6) {} }
    }
    function transformList(is3D, sep) {
        var l = ["ADBE Anchor Point"];
        if (sep) { l.push("ADBE Position_0", "ADBE Position_1"); if (is3D) l.push("ADBE Position_2"); }
        else l.push("ADBE Position");
        l.push("ADBE Scale");
        if (is3D) l.push("ADBE Orientation", "ADBE Rotate X", "ADBE Rotate Y");
        l.push("ADBE Rotate Z", "ADBE Opacity");
        return l;
    }

    function keyPair(pr, startV, endV, t1, t2, inInf, spatial) {
        var k1 = pr.addKey(t1);
        var k2 = pr.addKey(t2);
        pr.setValueAtKey(k1, startV);
        pr.setValueAtKey(k2, endV);
        var B = KeyframeInterpolationType.BEZIER;
        pr.setInterpolationTypeAtKey(k1, B, B);
        pr.setInterpolationTypeAtKey(k2, B, B);
        var n = pr.keyInTemporalEase(k1).length;
        pr.setTemporalEaseAtKey(k1, easeArr(n, DEFAULT_EASE), easeArr(n, DEFAULT_EASE));
        pr.setTemporalEaseAtKey(k2, easeArr(n, inInf), easeArr(n, DEFAULT_EASE));
        if (spatial) {
            var z = zeros(endV.length);
            pr.setSpatialTangentsAtKey(k1, z, z);
            pr.setSpatialTangentsAtKey(k2, z, z);
        }
    }

    // a new Reveal replaces an earlier one: drop Position keys inside [t1, t2] on every axis (X / Y / Z or combined)
    // so old motion (e.g. a Top reveal's Y keys) can't mix in. With no keys left, the property keeps its end-of-window value.
    function clearPosRange(L, t1, t2) {
        var T = tr(L), p = T.property("ADBE Position"), list = [], eps = 0.5 * L.containingComp.frameDuration, i, k;
        if (p.dimensionsSeparated) {
            list.push(T.property("ADBE Position_0"), T.property("ADBE Position_1"));
            if (L.threeDLayer) list.push(T.property("ADBE Position_2"));
        } else list.push(p);
        var cleared = false;
        for (i = 0; i < list.length; i++) {
            var pr = list[i], hit = [];
            if (!pr || !pr.numKeys) continue;
            for (k = 1; k <= pr.numKeys; k++) { var kt = pr.keyTime(k); if (kt >= t1 - eps && kt <= t2 + eps) hit.push(k); }
            if (!hit.length) continue;
            var rest = pr.valueAtTime(t2, false);
            for (k = hit.length - 1; k >= 0; k--) pr.removeKey(hit[k]);
            if (pr.numKeys === 0) pr.setValue(rest);
            cleared = true;
        }
        return cleared;
    }

    function animateOffset(L, off, t1, t2, inInf) {
        clearPosRange(L, t1, t2);
        var T = tr(L), p = T.property("ADBE Position"), log = [];
        function r1(v) { return Math.round(v * 10) / 10; }
        function readBack(pr) { // what AE really holds now at the two keys
            var out = [];
            for (var k = 1; k <= pr.numKeys; k++) {
                var kt = pr.keyTime(k);
                if (kt < t1 - 1e-4 || kt > t2 + 1e-4) continue;
                var v = pr.keyValue(k);
                out.push(v instanceof Array ? "[" + r1(v[0]) + "," + r1(v[1]) + "]" : r1(v));
            }
            var ex = ""; try { if (pr.expressionEnabled && pr.expression) ex = " +expr"; } catch (e) {}
            return out.join("→") + ex;
        }
        if (p.dimensionsSeparated) {
            for (var a = 0; a < 2; a++) {
                var pr = T.property("ADBE Position_" + a);
                if (Math.abs(off[a]) < 1e-6) {
                    if (pr.numKeys) log.push((a ? "Y" : "X") + " untouched (" + pr.numKeys + " keys)");
                    continue;
                }
                var v = pr.valueAtTime(t1, false);
                keyPair(pr, v + off[a], v, t1, t2, inInf, false);
                log.push((a ? "Y " : "X ") + readBack(pr));
            }
        } else {
            var end = copy(p.valueAtTime(t1, false));
            var start = copy(end); start[0] += off[0]; start[1] += off[1];
            keyPair(p, start, end, t1, t2, inInf, true);
            log.push("XY " + readBack(p));
        }
        return L.name + " [" + (p.dimensionsSeparated ? "sep" : "comb") + "] off " + r1(off[0]) + "," + r1(off[1]) + " · " + log.join(" · ");
    }

    // every precomp MOKIT creates goes into a "Precomp" folder at the project root (made if missing)
    var PRECOMP_FOLDER = "Precomp";
    function precompFolder() {
        var root = app.project.rootFolder;
        for (var i = 1; i <= root.numItems; i++) {
            var it = root.item(i);
            if (it instanceof FolderItem && it.name === PRECOMP_FOLDER) return it;
        }
        return app.project.items.addFolder(PRECOMP_FOLDER);
    }
    var NEW_PRECOMPS = [];                               // precomps made by the current action (Open new)
    function filePrecomp(c) { try { c.parentFolder = precompFolder(); } catch (e) {} NEW_PRECOMPS.push(c); }

    // ---- comps resized by script: AE bug — the hidden default camera (no camera layer) stays where the OLD size put it,
    // so a layer switched to 3D later jumps, and adding a camera "moves" it back. A comp MADE at the new size is fine →
    // when the whole action is done, every comp MOKIT resized (and that has no camera) is rebuilt at its size:
    // new comp, layers moved over with Edit > Copy / Paste (keys, expressions, effects, parents, mattes all kept),
    // the precomp layer switched to it, the old one removed. If anything doesn't match, the old comp simply stays.
    var FRESH_QUEUE = [];
    function setCompSize(c, W, H) {
        if (c.width === W && c.height === H) return;
        c.width = W; c.height = H;
        for (var i = 0; i < FRESH_QUEUE.length; i++) if (FRESH_QUEUE[i] === c) return;
        FRESH_QUEUE.push(c);
    }
    function compHasCamera(c) {
        for (var i = 1; i <= c.numLayers; i++) if (c.layer(i) instanceof CameraLayer) return true;
        return false;
    }
    var COMP_KEEP = ["bgColor", "displayStartTime", "frameBlending", "hideShyLayers", "motionBlur", "draft3d",
        "motionBlurAdaptiveSampleLimit", "motionBlurSamplesPerFrame", "preserveNestedFrameRate", "preserveNestedResolution",
        "shutterAngle", "shutterPhase", "resolutionFactor", "renderer", "dropFrame", "comment", "label"];
    function freshComp(old) {
        try { if (!old || !(old instanceof CompItem)) return false; } catch (e0) { return false; }   // removed / undone
        var n = old.numLayers, i;
        if (!n || compHasCamera(old)) return false;
        var users = [], ui, li, cs = old.usedIn;
        for (ui = 0; ui < cs.length; ui++) for (li = 1; li <= cs[ui].numLayers; li++) {
            var UL = cs[ui].layer(li);
            try { if (UL.source && UL.source.id === old.id) users.push(UL); } catch (eU) {}
        }
        var N = app.project.items.addComp(old.name + " ~", old.width, old.height, old.pixelAspect, old.duration, old.frameRate);
        for (i = 0; i < COMP_KEEP.length; i++) { try { N[COMP_KEEP[i]] = old[COMP_KEEP[i]]; } catch (eK) {} }
        try { N.workAreaStart = old.workAreaStart; N.workAreaDuration = old.workAreaDuration; } catch (eW) {}
        var locks = [], ok = false;
        try {
            old.openInViewer();
            for (i = 1; i <= n; i++) { var L = old.layer(i); locks.push(L.locked); if (L.locked) L.locked = false; }
            for (i = 1; i <= n; i++) old.layer(i).selected = true;
            app.executeCommand(19);                                   // Edit > Copy
            N.openInViewer();
            try { N.time = 0; } catch (eT) {}
            app.executeCommand(20);                                   // Edit > Paste
            if (N.numLayers === n) {
                ok = true;
                for (i = 1; i <= n; i++) {
                    var A = old.layer(i), B = N.layer(i);
                    if (A.name !== B.name) { ok = false; break; }
                    if (Math.abs(A.startTime - B.startTime) > 1e-6) B.startTime = A.startTime;   // keys travel with it
                    try { if (Math.abs(A.inPoint - B.inPoint) > 1e-6) B.inPoint = A.inPoint; if (Math.abs(A.outPoint - B.outPoint) > 1e-6) B.outPoint = A.outPoint; } catch (eIO) {}
                    if ((A.parent ? A.parent.index : 0) !== (B.parent ? B.parent.index : 0)) { ok = false; break; }
                }
            }
        } catch (e) { ok = false; }
        if (!ok) {
            try { N.remove(); } catch (eR) {}
            for (i = 1; i <= n && i <= locks.length; i++) { try { old.layer(i).locked = locks[i - 1]; old.layer(i).selected = false; } catch (eL) {} }
            return false;
        }
        try {
            var mk = old.markerProperty;
            for (i = 1; i <= mk.numKeys; i++) N.markerProperty.setValueAtTime(mk.keyTime(i), mk.keyValue(i));
        } catch (eM) {}
        for (i = 1; i <= n; i++) { try { N.layer(i).selected = false; N.layer(i).locked = locks[i - 1]; } catch (eL2) {} }
        for (i = 0; i < users.length; i++) { try { users[i].replaceSource(N, false); } catch (eS) {} }
        var nm = old.name, folder = old.parentFolder;
        try { old.remove(); } catch (eD) {}
        try { N.name = nm; } catch (eN) {}
        try { N.parentFolder = folder; } catch (eF) {}
        for (i = 0; i < NEW_PRECOMPS.length; i++) if (NEW_PRECOMPS[i] === old) NEW_PRECOMPS[i] = N;
        return N;
    }
    // Open new (PRECOMP option): after a precomp is made, step into it (the first one if several were made)
    function openNewPrecomp() {
        var c = NEW_PRECOMPS[0]; NEW_PRECOMPS = [];
        try { if (c && c instanceof CompItem) { c.openInViewer(); for (var i = 1; i <= c.numLayers; i++) c.layer(i).selected = false; } } catch (e) {}
    }
    function flushFresh(noBack) {
        if (!FRESH_QUEUE.length) return 0;
        var q = FRESH_QUEUE; FRESH_QUEUE = [];
        var back = app.project.activeItem, sel = [], i, done = 0;
        try { if (back instanceof CompItem) { var s = back.selectedLayers; for (i = 0; i < s.length; i++) sel.push(s[i].index); } } catch (eS) {}
        var oldT = null; try { oldT = back.time; } catch (eT) {}
        for (i = 0; i < q.length; i++) { if (q[i] === back) continue; try { if (freshComp(q[i])) done++; } catch (e) {} }
        try {
            if (back instanceof CompItem && !noBack) {
                back.openInViewer();
                if (oldT !== null) back.time = oldT;
                for (i = 1; i <= back.numLayers; i++) back.layer(i).selected = false;
                for (i = 0; i < sel.length; i++) back.layer(sel[i]).selected = true;
            }
        } catch (eB) {}
        return done;
    }

    // ---- meaningful names for new precomps: skip "Shape Layer 1", "box1", "bg"… and prefer what the art is called ----
    // (no regular expressions here: ExtendScript's regex engine can crash AE on some names with
    //  case-insensitive patterns that mix Korean — it did on one layer name. Plain string checks instead.)
    function wordSet(list) { var o = {}; for (var i = 0; i < list.length; i++) o["w" + list[i]] = true; return o; }
    var GEN_WORDS = wordSet(["shape layer", "셰이프 레이어", "모양 레이어", "layer", "레이어", "rectangle", "rect", "사각형", "ellipse", "타원",
        "polygon", "다각형", "star", "별", "group", "그룹", "solid", "단색", "null", "adjustment layer", "조정 레이어", "camera", "카메라",
        "light", "조명", "text", "텍스트", "path", "패스", "outlines", "윤곽선",
        "box", "bg", "back", "background", "base", "frame", "square", "circle", "line", "shape", "item", "object", "obj", "element", "elem",
        "asset", "img", "image", "pic", "art", "vector", "배경", "박스", "상자", "네모", "동그라미", "선", "도형", "요소", "이미지", "그림",
        "untitled", "제목 없음", "comp", "컴프", "precomp", "pre-comp", "composition", "컴포지션"]);
    var SOLID_COLORS = wordSet(["", "white", "black", "red", "gray", "grey", "dark", "light", "medium", "흰색", "검정", "회색"]);
    function isSpaceCh(c) { return c === " " || c === "\t" || c === "\r" || c === "\n" || c === "\u3000" || c === "\u00A0"; }
    function isDigitCh(c) { return c >= "0" && c <= "9"; }
    function trimStr(t) { var a = 0, b = t.length; while (a < b && isSpaceCh(t.charAt(a))) a++; while (b > a && isSpaceCh(t.charAt(b - 1))) b--; return t.substring(a, b); }
    function stripNumberTail(t) {        // "Shape Layer 12" / "box_3" / "bg-" → "Shape Layer" / "box" / "bg"
        var i = t.length;
        while (i > 0 && isDigitCh(t.charAt(i - 1))) i--;
        while (i > 0 && (isSpaceCh(t.charAt(i - 1)) || "_-.".indexOf(t.charAt(i - 1)) >= 0)) i--;
        return t.substring(0, i);
    }
    function isGenericName(n) {
        n = trimStr(String(n || ""));
        if (!n) return true;
        var onlyNum = true;                                                 // only digits / spaces / _ - .
        for (var c = 0; c < n.length && onlyNum; c++) { var ch = n.charAt(c); if (!(isDigitCh(ch) || isSpaceCh(ch) || "_-.".indexOf(ch) >= 0)) onlyNum = false; }
        if (onlyNum) return true;
        var base = stripNumberTail(n).toLowerCase();
        if (base === "") return true;
        if (GEN_WORDS["w" + base]) return true;
        var tails = ["solid", "단색"];                                      // "white solid 2", "검정 단색"
        for (var i = 0; i < tails.length; i++) {
            var tl = tails[i];
            if (base.length >= tl.length && base.substring(base.length - tl.length) === tl) {
                if (SOLID_COLORS["w" + trimStr(base.substring(0, base.length - tl.length))]) return true;
            }
        }
        return false;
    }
    API.askName = false;
    var MEDIA_EXT = wordSet(["png", "jpg", "jpeg", "psd", "ai", "eps", "pdf", "svg", "tif", "tiff", "gif", "bmp", "webp", "mov", "mp4"]);
    var OUR_SUFFIX = wordSet(["vector", "outlines", "윤곽선", "merged", "pack", "reveal"]);
    function cleanName(n) {
        n = String(n || "");
        if (n.indexOf("/") > 0) {                                         // PSD layer footage "Layer 4/poster.psd"
            var parts = n.split("/"), layerPart = cleanName(parts[0]), filePart = cleanName(parts[parts.length - 1]);
            return (!isGenericName(layerPart) || isGenericName(filePart)) ? layerPart : filePart;
        }
        var dot = n.lastIndexOf(".");
        if (dot > 0 && MEDIA_EXT["w" + n.substring(dot + 1).toLowerCase()]) n = n.substring(0, dot);
        for (var k = 0; k < 3; k++) {                                     // our / AE suffixes: "… Vector", "… Outlines 2"
            var t = trimStr(n), j = t.length;
            while (j > 0 && isDigitCh(t.charAt(j - 1))) j--;
            var core = (j < t.length) ? trimStr(t.substring(0, j)) : t;
            if (j < t.length && !(j > 0 && isSpaceCh(t.charAt(j - 1)))) core = t;   // digits must be a separate word
            var sp = core.lastIndexOf(" ");
            if (sp > 0 && OUR_SUFFIX["w" + core.substring(sp + 1).toLowerCase()]) n = core.substring(0, sp); else break;
        }
        return trimStr(n);
    }
    // candidates: a text layer's own words come first, then any non-generic layer name (top of the stack first)
    function meaningfulName(layers, fallback) {
        var best = null, bestScore = -1;
        for (var i = 0; i < layers.length; i++) {
            var L = layers[i], n = cleanName(L.name), score = 1;
            if (isText(L)) {
                score = 3;
                if (isGenericName(n)) {
                    try { n = cleanName(String(L.property("ADBE Text Properties").property("ADBE Text Document").value.text).split(/[\r\n]/)[0]); } catch (e) {}
                }
            }
            if (isGenericName(n)) continue;
            if (n.length > 40) n = n.substring(0, 40);
            if (score > bestScore) { best = n; bestScore = score; }
        }
        return best || cleanName(fallback) || "Precomp";
    }
    function uniqueItemName(n) {
        var used = {};
        for (var i = 1; i <= app.project.numItems; i++) used[app.project.item(i).name] = true;
        if (!used[n]) return n;
        for (var k = 2; k < 1000; k++) if (!used[n + " " + k]) return n + " " + k;
        return n;
    }
    // ---- clipboard for text boxes: AE's own prompt() (and some dialogs on macOS) never get Cmd+V,
    // so MOKIT reads the clipboard itself (pbpaste / PowerShell, through a UTF-8 temp file so Korean survives)
    function readClipboard() {
        var f = new File(Folder.temp.fsName + "/mokit_clip_" + (new Date().getTime()) + ".txt"), txt = null;
        try {
            if ($.os.indexOf("Windows") !== -1)
                system.callSystem("powershell -NoProfile -NonInteractive -Command \"Get-Clipboard -Raw | Out-File -Encoding utf8 -FilePath '" + f.fsName + "'\"");
            else
                system.callSystem("/bin/sh -c \"LANG=en_US.UTF-8 /usr/bin/pbpaste > '" + f.fsName + "'\"");
            if (f.exists) {
                f.encoding = "UTF-8";
                if (f.open("r")) { txt = f.read(); f.close(); }
                f.remove();
            }
        } catch (e) { try { f.close(); f.remove(); } catch (e2) {} }
        if (txt === null) return null;
        if (txt.charCodeAt(0) === 0xFEFF) txt = txt.substr(1);
        return txt;
    }
    // Cmd / Ctrl+V in this edit box pastes the clipboard (one line unless the box is multiline)
    function enablePaste(et, multiline) {
        et.addEventListener("keydown", function (ev) {
            try {
                if (ev.keyName !== "V" || !(ev.metaKey || ev.ctrlKey)) return;
                var c = readClipboard();
                if (c === null) return;
                if (!multiline) c = c.replace(/[\r\n]+/g, " ").replace(/^\s+|\s+$/g, "");
                et.textselection = c;
                ev.preventDefault();
            } catch (e) {}
        });
    }
    // ask for a name: like prompt(), but paste works (Cmd / Ctrl+V or the Paste button). null = Cancel
    function askText(title, value) {
        var d = new Window("dialog", title);
        d.orientation = "column"; d.alignChildren = ["fill", "top"]; d.margins = 14; d.spacing = 8;
        var et = d.add("edittext", undefined, value || "");
        et.preferredSize = [320, 24];
        enablePaste(et, false);
        var r = d.add("group"); r.orientation = "row"; r.alignment = ["fill", "top"];
        var bP = r.add("button", undefined, "Paste");
        bP.helpTip = "Paste the clipboard here (Cmd / Ctrl+V works too)\n클립보드 붙여넣기";
        bP.onClick = function () { var c = readClipboard(); if (c !== null) { et.text = c.replace(/[\r\n]+/g, " ").replace(/^\s+|\s+$/g, ""); } et.active = true; };
        var sp = r.add("group"); sp.alignment = ["fill", "center"];
        r.add("button", undefined, "Cancel", { name: "cancel" });
        r.add("button", undefined, "OK", { name: "ok" });
        et.active = true;
        return d.show() === 1 ? et.text : null;
    }
    // final precomp name: meaningful, unique, and asked for when "Ask name" is on (Cancel stops the action)
    function precompName(layers, fallback) {
        var n = uniqueItemName(meaningfulName(layers, fallback));
        if (!API.askName || API.silent) return n;
        var typed = askText("Precomp name / 프리컴프 이름", n);
        if (typed === null) stop("Cancelled.");
        typed = String(typed).replace(/^\s+|\s+$/g, "");
        return typed ? uniqueItemName(typed) : n;
    }

    // ---- layer styles stay outside: copied from the source layer onto the precomp layer ----
    // (AE scripting can't create layer styles directly, so this uses Edit > Copy / Paste on the active comp)
    API.stylesOut = true;
    API.sepPos = true; // precomp layer Position → Separate Dimensions
    function separatePos(L) {
        if (!API.sepPos) return;
        try { var p = tr(L).property("ADBE Position"); if (!p.dimensionsSeparated) p.dimensionsSeparated = true; } catch (e) {}
    }
    function layerStylesOf(L) { try { return L.property("ADBE Layer Styles"); } catch (e) { return null; } }
    function hasLayerStyles(L) {
        var ls = layerStylesOf(L);
        if (!ls) return false;
        try { if (ls.canSetEnabled) return true; } catch (e0) {}
        try {
            for (var i = 1; i <= ls.numProperties; i++) {
                var c = ls.property(i);
                if (c.matchName === "ADBE Blend Options Group") continue;
                if (c.canSetEnabled && c.enabled) return true;
            }
        } catch (e1) {}
        return false;
    }
    function firstKeyTime(g) {
        var t = Infinity;
        for (var i = 1; i <= g.numProperties; i++) {
            var p = g.property(i);
            if (p.propertyType === PropertyType.PROPERTY) { if (p.numKeys > 0) t = Math.min(t, p.keyTime(1)); }
            else t = Math.min(t, firstKeyTime(p));
        }
        return t;
    }
    function deselectAll(comp) {
        var sp = comp.selectedProperties, i;
        for (i = sp.length - 1; i >= 0; i--) { try { sp[i].selected = false; } catch (e) {} }
        var sl = comp.selectedLayers;
        for (i = 0; i < sl.length; i++) { try { sl[i].selected = false; } catch (e2) {} }
    }
    // call BEFORE precompose, while the layer is still in the comp
    function copyStyles(comp, L) {
        if (!API.stylesOut || !hasLayerStyles(L)) return null;
        try {
            var ls = layerStylesOf(L);
            var t = firstKeyTime(ls);
            deselectAll(comp);
            L.selected = true;
            ls.selected = true;
            comp.openInViewer();
            app.executeCommand(19); // Edit > Copy
            return { t: t };
        } catch (e) { return null; }
    }
    // call AFTER precompose: paste onto the precomp layer, then switch the originals off inside
    function pasteStyles(comp, target, inner, info) {
        if (!info) return false;
        var oldT = comp.time;
        var before = hasLayerStyles(target); // a fresh precomp layer has none; if it "has" some, detection is unreliable
        try {
            deselectAll(comp);
            target.selected = true;
            comp.openInViewer();
            if (info.t !== Infinity) comp.time = info.t; // pasted keyframes land at the CTI → keep their timing
            app.executeCommand(20); // Edit > Paste
        } catch (e) { try { comp.time = oldT; } catch (eT) {} return false; }
        try { comp.time = oldT; } catch (eT2) {}
        if (before || !hasLayerStyles(target)) return false; // not confirmed → leave the originals as they were
        var ls = layerStylesOf(inner);
        if (ls) {
            for (var i = ls.numProperties; i >= 1; i--) {
                var c = ls.property(i);
                if (c.matchName === "ADBE Blend Options Group") continue;
                try { if (c.canSetEnabled && c.enabled) c.remove(); } catch (eR) { try { c.enabled = false; } catch (eD) {} }
            }
            try { ls.enabled = false; } catch (eG) {}
        }
        return true;
    }

    // Vector (text/shape): precomp sized to the vector bounds, transforms moved onto the precomp layer
    // union of a layer's content box over [t0, t1] (layer space) — up to 60 samples
    function lifeRect(L, t0, t1, extents) {
        var fd = L.containingComp.frameDuration, span = Math.max(0, t1 - t0 - fd);
        var n = Math.max(1, Math.min(60, Math.ceil(span / fd)));
        var b = null;
        for (var i = 0; i <= n; i++) {
            var tt = t0 + span * i / n, r;
            try { r = visibleRect(L, tt, extents); } catch (e) { continue; }
            if (!(r.width > 0 || r.height > 0)) continue;
            if (!b) b = { l: r.left, t: r.top, r: r.left + r.width, b: r.top + r.height };
            else {
                b.l = Math.min(b.l, r.left); b.t = Math.min(b.t, r.top);
                b.r = Math.max(b.r, r.left + r.width); b.b = Math.max(b.b, r.top + r.height);
            }
        }
        if (!b) return visibleRect(L, t0, extents);
        return { left: b.l, top: b.t, width: b.r - b.l, height: b.b - b.t };
    }

    // opt (Pack, one layer): { name, tIn, tOut, pad, collapse } — default is Reveal's behaviour
    // ---- "Leave all attributes" for text / shape precomps: what stays ON the layer moves onto the precomp layer ----
    // d = inner layer space → precomp space (the content sits shifted by d inside the precomp)
    function shiftShape(v, d) {
        var s2 = new Shape(), vs = [], i;
        for (i = 0; i < v.vertices.length; i++) vs.push([v.vertices[i][0] + d[0], v.vertices[i][1] + d[1]]);
        s2.vertices = vs; s2.inTangents = v.inTangents; s2.outTangents = v.outTangents; s2.closed = v.closed;
        try { if (v.featherSegLocs && v.featherSegLocs.length) { s2.featherSegLocs = v.featherSegLocs; s2.featherRelSegLocs = v.featherRelSegLocs;
              s2.featherRadii = v.featherRadii; s2.featherInterps = v.featherInterps; s2.featherTensions = v.featherTensions;
              s2.featherTypes = v.featherTypes; s2.featherRelCornerAngles = v.featherRelCornerAngles; } } catch (eF) {}
        return s2;
    }
    function moveMasksOut(inner, pl, d) {
        var mp = inner.property("ADBE Mask Parade"), n = mp.numProperties, moved = 0, fails = [], i;
        for (i = 1; i <= n; i++) {
            var m = inner.property("ADBE Mask Parade").property(i);
            var nm = pl.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
            try { nm.name = m.name; } catch (e1) {}
            try { nm.maskMode = m.maskMode; } catch (e2) {}
            try { nm.inverted = m.inverted; } catch (e3) {}
            try { nm.rotoBezier = m.rotoBezier; } catch (e4) {}
            try { nm.color = m.color; } catch (e5) {}
            nm = pl.property("ADBE Mask Parade").property(pl.property("ADBE Mask Parade").numProperties);
            copyKeyed(m.property("ADBE Mask Shape"), nm.property("ADBE Mask Shape"), function (v) { return shiftShape(v, d); }, fails);
            var other = ["ADBE Mask Feather", "ADBE Mask Opacity", "ADBE Mask Offset"];
            for (var k = 0; k < other.length; k++) copyKeyed(m.property(other[k]), nm.property(other[k]), null, fails);
            moved++;
        }
        if (moved && !fails.length) { for (i = n; i >= 1; i--) { try { inner.property("ADBE Mask Parade").property(i).remove(); } catch (eR) {} } }
        return fails.length ? -1 : moved;
    }
    function shiftSpatialParams(g, d) {        // effect points (centres, light positions…) follow the content
        var n = 0; try { n = g.numProperties; } catch (e0) { return; }
        for (var i = 1; i <= n; i++) {
            var p; try { p = g.property(i); } catch (e1) { continue; }
            if (p.propertyType !== PropertyType.PROPERTY) { shiftSpatialParams(p, d); continue; }
            var vt = p.propertyValueType;
            if (vt !== PropertyValueType.TwoD_SPATIAL && vt !== PropertyValueType.ThreeD_SPATIAL) continue;
            try {
                if (p.numKeys) { for (var k = 1; k <= p.numKeys; k++) { var v = p.keyValue(k); v[0] += d[0]; v[1] += d[1]; p.setValueAtKey(k, v); } }
                else { var w = p.value; w[0] += d[0]; w[1] += d[1]; p.setValue(w); }
            } catch (e2) {}
        }
    }
    // effects can only travel through Edit > Copy / Paste (keys, expressions and all). Returns moved count, -1 = left inside
    function moveEffectsOut(comp, pre, inner, pl, d) {
        var fx = inner.property("ADBE Effect Parade"), n = fx.numProperties, i;
        if (!n) return 0;
        var oldT = comp.time, tFirst = firstKeyTime(fx);
        try {
            pre.openInViewer();
            deselectAll(pre);
            inner.selected = true;
            for (i = 1; i <= n; i++) inner.property("ADBE Effect Parade").property(i).selected = true;
            app.executeCommand(19);                                          // Edit > Copy
            comp.openInViewer();
            deselectAll(comp);
            pl.selected = true;
            var before = pl.property("ADBE Effect Parade").numProperties;
            if (tFirst !== Infinity) comp.time = tFirst + pl.startTime;     // pasted keys land at the CTI → keep their timing
            app.executeCommand(20);                                          // Edit > Paste
            try { comp.time = oldT; } catch (eT) {}
            var px = pl.property("ADBE Effect Parade"), after = px.numProperties;
            if (after - before !== n) {                                      // not what we expected → undo the paste, keep them inside
                for (i = after; i > before; i--) { try { px.property(i).remove(); } catch (eR) {} }
                return -1;
            }
            for (i = before + 1; i <= after; i++) shiftSpatialParams(pl.property("ADBE Effect Parade").property(i), d);
            for (i = n; i >= 1; i--) { try { inner.property("ADBE Effect Parade").property(i).remove(); } catch (eR2) {} }
            return n;
        } catch (e) { try { comp.time = oldT; comp.openInViewer(); } catch (eT2) {} return -1; }
    }
    function precompVector(comp, idx, t, opt) {
        opt = opt || {};
        var src = comp.layer(idx);
        var nm = opt.name || src.name;
        var is3D = src.threeDLayer;
        var sep = tr(src).property("ADBE Position").dimensionsSeparated;
        var parentIdx = src.parent ? src.parent.index : 0;
        var mb = src.motionBlur;
        var list = transformList(is3D, sep);
        var snaps = [];
        for (var i = 0; i < list.length; i++) snaps.push(snapProp(tr(src).property(list[i])));
        var tIn = opt.tIn !== undefined ? opt.tIn : t, tOut = opt.tOut !== undefined ? opt.tOut : src.outPoint; // Reveal: precomp starts at the CTI
        // size = everything the layer shows from here to its end (lines drawn on with Trim Paths, growing shapes…),
        // measured BEFORE precomposing so an empty layer is skipped cleanly
        var r = lifeRect(src, tIn, tOut, true);
        if (r.width < 0.01 && r.height < 0.01) return null;      // truly empty; a thin line (one side ~0) is fine
        if (opt.pad) r = { left: r.left - opt.pad, top: r.top - opt.pad, width: r.width + 2 * opt.pad, height: r.height + 2 * opt.pad };
        var styles = copyStyles(comp, src);

        var pre = comp.layers.precompose([idx], nm, true);      // Reveal keeps the layer's own name
        filePrecomp(pre);
        var pl = comp.layer(idx);
        var inner = pre.layer(1);
        retimePrecomp(pre, pl, tIn, tOut);
        var tl = (t - pl.startTime) * 100 / pl.stretch;

        var W = Math.max(4, Math.ceil(r.width)), H = Math.max(4, Math.ceil(r.height));
        setCompSize(pre, W, H);
        var rc = [r.left + r.width / 2, r.top + r.height / 2], pc = [W / 2, H / 2];

        // inner: neutral transform, content centered in the precomp
        var IT = tr(inner);
        if (inner.threeDLayer) inner.threeDLayer = false;
        var ip = IT.property("ADBE Position");
        if (ip.dimensionsSeparated) {
            clearProp(IT.property("ADBE Position_0")); clearProp(IT.property("ADBE Position_1"));
            ip.dimensionsSeparated = false;
        }
        var resetList = ["ADBE Anchor Point", "ADBE Position", "ADBE Scale", "ADBE Rotate Z", "ADBE Opacity"];
        for (i = 0; i < resetList.length; i++) clearProp(IT.property(resetList[i]));
        var av = copy(IT.property("ADBE Anchor Point").value); av[0] = rc[0]; av[1] = rc[1];
        IT.property("ADBE Anchor Point").setValue(av);
        var pv = copy(ip.value); pv[0] = pc[0]; pv[1] = pc[1];
        ip.setValue(pv);
        var sv = copy(IT.property("ADBE Scale").value); for (i = 0; i < sv.length; i++) sv[i] = 100;
        IT.property("ADBE Scale").setValue(sv);
        IT.property("ADBE Rotate Z").setValue(0);
        IT.property("ADBE Opacity").setValue(100);

        // outer: original transforms (anchor remapped into precomp space)
        if (is3D) pl.threeDLayer = true;
        var PT = tr(pl);
        if (sep) PT.property("ADBE Position").dimensionsSeparated = true;
        for (i = 0; i < list.length; i++) {
            var map = null;
            if (list[i] === "ADBE Anchor Point") {
                map = function (v) { var o = copy(v); o[0] = v[0] - rc[0] + pc[0]; o[1] = v[1] - rc[1] + pc[1]; return o; };
            }
            applySnap(PT.property(list[i]), snaps[i], map);
        }
        if (parentIdx) {
            var par = comp.layer(parentIdx);
            try { pl.setParentWithJump(par); } catch (eP) { try { pl.parent = par; } catch (eP2) {} }
        }
        try { pl.motionBlur = mb; } catch (eM) {}
        pl.collapseTransformation = false; // the precomp frame must clip
        var stylesMoved = pasteStyles(comp, pl, inner, styles);
        // like "Leave all attributes": effects, masks and blending mode go onto the precomp layer too
        var dIn = [pc[0] - rc[0], pc[1] - rc[1]];
        var fxMoved = moveEffectsOut(comp, pre, inner, pl, dIn);
        var masksMoved = moveMasksOut(inner, pl, dIn);
        try { if (inner.blendingMode !== BlendingMode.NORMAL) { pl.blendingMode = inner.blendingMode; inner.blendingMode = BlendingMode.NORMAL; } } catch (eBM) {}
        try { pl.label = inner.label; } catch (eLb) {}
        // Pack: the box already holds everything the layer ever shows, so nothing needs clipping —
        // collapse keeps text / shapes sharp when the precomp layer is scaled up (not with layer styles on it)
        if (opt.collapse && !stylesMoved && !hasLayerStyles(pl) && !(fxMoved > 0)) { try { pl.collapseTransformation = true; } catch (eC) {} }
        separatePos(pl);
        return { pl: pl, pre: pre, inner: inner, tl: tl, W: W, H: H, stylesMoved: stylesMoved, styled: !!styles, fxMoved: fxMoved, masksMoved: masksMoved };
    }

    // Timing: the precomp layer starts where the content started (e.g. frame 100),
    // inside the precomp everything starts at frame 0, and the precomp is as long as its content
    function forEachKeyed(g, fn) {
        for (var i = 1; i <= g.numProperties; i++) {
            var p = g.property(i);
            if (!p) continue;
            if (p.propertyType === PropertyType.PROPERTY) {
                try { if (p.canVaryOverTime && p.numKeys > 0) fn(p); } catch (e) {}
            } else forEachKeyed(p, fn);
        }
    }
    function shiftLayerKeys(L, d) {
        forEachKeyed(L, function (p) {
            if (p.matchName === "ADBE Marker") return; // layer markers aren't regular keyframes
            var snaps = [];
            try { for (var k = 1; k <= p.numKeys; k++) snaps.push(snapKey(p, k)); } catch (eS) { return; } // read first; skip if unreadable
            moveKeys(p, snaps, d, true);
        });
    }
    function retimePrecomp(pre, pl, tIn, tOut) {
        var fd = pre.frameDuration, i;
        var t0 = Math.round(tIn / fd) * fd;
        // comp time t0 must become precomp time 0. "Move all attributes" leaves the precomp layer at 0;
        // "Leave all attributes" keeps the source's own start → shift by the difference
        var shift = t0 - pl.startTime;
        for (i = 1; i <= pre.numLayers; i++) {
            var L = pre.layer(i), lk = L.locked;
            if (lk) L.locked = false;
            L.startTime -= shift;                    // content starts at 0 (its keys travel with it)
            if (lk) L.locked = true;
        }
        var dur = Math.max(fd, Math.round((tOut - t0) / fd) * fd);
        try { pre.duration = dur; } catch (eD) {}
        var d = t0 - pl.startTime;
        if (Math.abs(d) > 1e-9) {
            pl.startTime = t0;                       // moves the layer AND its keys by d…
            shiftLayerKeys(pl, -d);                  // …so put its own keys back where they were
        }
        try { pl.inPoint = t0; pl.outPoint = t0 + dur; } catch (eT) {}
    }

    // Footage / solid / precomp: Leave all attributes → precomp = source size
    function precompFootage(comp, idx, t) {
        var nm = comp.layer(idx).name;
        var tIn = t, tOut = comp.layer(idx).outPoint;   // Reveal: precomp starts at the CTI
        var pre = comp.layers.precompose([idx], nm, false);     // Reveal keeps the layer's own name
        filePrecomp(pre);
        var pl = comp.layer(idx);
        retimePrecomp(pre, pl, tIn, tOut);

        // masks stay on the precomp layer → shrink the precomp to the masked area (same look)
        var mb = maskBox(pl, t);
        if (mb) {
            var l = Math.max(0, mb.left), tp = Math.max(0, mb.top);
            var rt = Math.min(pre.width, mb.left + mb.width), bt = Math.min(pre.height, mb.top + mb.height);
            if (rt - l >= 1 && bt - tp >= 1) {
                var x0 = Math.floor(l), y0 = Math.floor(tp);
                var W = Math.max(4, Math.ceil(rt - x0)), H = Math.max(4, Math.ceil(bt - y0));
                setCompSize(pre, W, H);
                for (var i = 1; i <= pre.numLayers; i++) {
                    var IL = pre.layer(i), lk = IL.locked;
                    if (IL.parent) continue;
                    if (lk) IL.locked = false;
                    offsetPosition(IL, [-x0, -y0]);
                    if (lk) IL.locked = true;
                }
                offsetProp(tr(pl).property("ADBE Anchor Point"), [-x0, -y0]);
                shiftMasks(pl, -x0, -y0);
            }
        }
        separatePos(pl);
        return { pl: pl, pre: pre, inner: pre.layer(1), tl: (t - pl.startTime) * 100 / pl.stretch };
    }

    // In place (no precomp): the largest selected layer slides in from just outside the comp frame;
    // the other selected layers are parented to it and follow. Made for use inside a Pack (Largest) precomp.
    function isDescendantOf(L, A) {
        var p = L.parent;
        while (p) { if (p.index === A.index) return true; p = p.parent; }
        return false;
    }
    // just far enough that a layer with box lb starts completely outside the comp frame
    // (plain if / else: ExtendScript mis-reads chained "a ? b : c ? d : e" — that turned Left / Right into Top)
    function offscreenOffset(comp, dir, lb) {
        if (dir === "left") return [-lb.r, 0];
        if (dir === "right") return [comp.width - lb.l, 0];
        if (dir === "top") return [0, -lb.b];
        return [0, comp.height - lb.t];
    }
    // Layer mode. Default: every selected layer comes in on its own, from just outside the comp frame.
    // grouped (Alt-click): the largest one comes in and the others are parented to it (monitor + what's on it).
    function revealInPlace(comp, ls, dir, t, frames, inInf, grouped) {
        var t2 = t + frames * comp.frameDuration, i, ok = [];
        for (i = 0; i < ls.length; i++) {
            if (ls[i].locked || !hasBounds(ls[i]) || t >= ls[i].outPoint) continue; // skip layers that ended before the CTI
            ok.push(ls[i]);
        }
        if (!ok.length) stop("Select unlocked layers with visible content (not camera / light).");
        if (!grouped) {
            var moved = [], dbgs = [];
            for (i = 0; i < ok.length; i++) {
                var L = ok[i], skip = false;
                // a layer whose parent (or grand-parent) is also selected already comes in with it
                for (var j = 0; j < ok.length; j++) if (j !== i && isDescendantOf(L, ok[j])) { skip = true; break; }
                if (skip) continue;
                clearPosRange(L, t, t2);                                   // an earlier reveal would leave it off-screen
                var b = compBounds(L, t, true);
                if (!(b.w > 0 || b.h > 0)) continue;
                var mv = screenMove(L, t, offscreenOffset(comp, dir, b));
                dbgs.push(animateOffset(L, mv.off, t, t2, inInf));
                moved.push(L);
            }
            if (!moved.length) stop("Select unlocked layers with visible content (not camera / light).");
            deselectAll(comp);
            for (i = 0; i < moved.length; i++) moved[i].selected = true;
            return { ok: true, count: moved.length, unit: "layer", note: "in place · each on its own", dbg: dbgs.join(" | ") };
        }
        var leader = null, lb = null, area = -1;
        for (i = 0; i < ok.length; i++) {
            var bb = compBounds(ok[i], t, true), a = bb.w * bb.h;             // masked area counts as the size
            if (a > area) { area = a; leader = ok[i]; lb = bb; }
        }
        if (!leader || area <= 0) stop("Select unlocked layers with visible content (not camera / light).");
        if (clearPosRange(leader, t, t2)) lb = compBounds(leader, t, true);
        var linked = 0;
        for (i = 0; i < ok.length; i++) {
            var Lk = ok[i];
            if (Lk.index === leader.index || isDescendantOf(Lk, leader)) continue;
            try { Lk.parent = leader; linked++; } catch (eP) {} // keeps its on-screen position
        }
        var off = offscreenOffset(comp, dir, lb);
        var mv2 = screenMove(leader, t, off);
        var dbg = "in place grouped " + dir + " · " + mv2.how + " · leader " + leader.name + " · " + animateOffset(leader, mv2.off, t, t2, inInf);
        deselectAll(comp);
        leader.selected = true;
        var res = { ok: true, count: 1, unit: "layer", note: "in place · grouped", dbg: dbg };
        if (linked) res.note = "in place · " + linked + " layer" + (linked === 1 ? "" : "s") + " follow " + leader.name;
        return res;
    }

    var SCREEN_DIR = { left: [-1, 0], right: [1, 0], top: [0, -1], bottom: [0, 1] };

    // Ask AE itself where points land on screen: one temporary null with a Point Control per question,
    // each expression returns a comp-space [x, y]. Covers 3D layers, Orientation / X / Y rotation, parents
    // and cameras, which the 2D math (Z rotation only) can't see. Returns null if AE can't answer.
    var probeNote = "";   // why the last probe was rejected (goes into the report log)
    function probeComp(comp, t, build) {
        var tmp = null, out = null;
        // two questions with known answers around the real ones: if AE hands back anything else, nothing is trusted
        var CAL1 = [123.25, 456.5], CAL2 = [-77.75, 31.125];
        probeNote = "";
        try {
            tmp = comp.layers.addNull();
            tmp.enabled = false;
            var exprs = build();                     // built AFTER the null exists: layer indices have shifted by one
            exprs = ["[" + CAL1[0] + ", " + CAL1[1] + "]"].concat(exprs, ["[" + CAL2[0] + ", " + CAL2[1] + "]"]);
            var fx = tmp.property("ADBE Effect Parade"), i, vals = [];
            for (i = 0; i < exprs.length; i++) fx.addProperty("ADBE Point Control");
            for (i = 0; i < exprs.length; i++) fx.property(i + 1).property(1).expression = exprs[i];
            for (i = 0; i < exprs.length; i++) {
                var pr = fx.property(i + 1).property(1);  // fresh reference every time
                var bad = false; try { bad = !!pr.expressionError; } catch (eE) {}
                var v = pr.valueAtTime(t, false);
                if (bad || !isFinite(v[0]) || !isFinite(v[1])) { probeNote = "probe error"; vals = null; break; }
                vals.push([v[0], v[1]]);
            }
            if (vals) {
                var c1 = vals[0], c2 = vals[vals.length - 1];
                if (Math.abs(c1[0] - CAL1[0]) > 1e-3 || Math.abs(c1[1] - CAL1[1]) > 1e-3 || Math.abs(c2[0] - CAL2[0]) > 1e-3 || Math.abs(c2[1] - CAL2[1]) > 1e-3)
                    probeNote = "probe check failed (" + Math.round(c1[0] * 100) / 100 + "," + Math.round(c1[1] * 100) / 100 + ")";
                else out = vals.slice(1, vals.length - 1);
            }
        } catch (e) { out = null; probeNote = "probe: " + e.toString(); }
        try { if (tmp) tmp.remove(); } catch (eR) {}
        return out;
    }
    // only 3D (the layer or any parent) needs AE's own answer — 2D math is exact for 2D layers
    function in3D(L) {
        var p = L, n = 0;
        while (p && n++ < 50) { try { if (p.threeDLayer) return true; } catch (e) {} p = p.parent; }
        return false;
    }
    function vecStr(v) { return "[" + v[0] + ", " + v[1] + ", " + (v.length > 2 ? v[2] : 0) + "]"; }

    // slide offset inside a precomp, so that ON SCREEN the content comes from `dir`, whatever the
    // precomp layer's rotation / flip / 3D orientation / camera: pick the precomp axis that points most along the screen direction
    function screenSlide(pl, t, dir, W, H) {
        var d = SCREEN_DIR[dir], o, px, py;
        var c = [W / 2, H / 2], kx = Math.max(1, W / 4), ky = Math.max(1, H / 4);
        var pr = !in3D(pl) ? null : probeComp(pl.containingComp, t, function () {
            var L = "thisComp.layer(" + pl.index + ")";
            return [L + ".toComp(" + vecStr(c) + ")", L + ".toComp(" + vecStr([c[0] + kx, c[1]]) + ")", L + ".toComp(" + vecStr([c[0], c[1] + ky]) + ")"];
        });
        if (pr) { o = pr[0]; px = [o[0] + (pr[1][0] - o[0]) / kx, o[1] + (pr[1][1] - o[1]) / kx]; py = [o[0] + (pr[2][0] - o[0]) / ky, o[1] + (pr[2][1] - o[1]) / ky]; }
        else {
            try { o = compPoint(pl, t, 0, 0); px = compPoint(pl, t, 1, 0); py = compPoint(pl, t, 0, 1); }
            catch (e) { return { off: [d[0] * W, d[1] * H], len: d[0] ? W : H }; }
        }
        var ex = [px[0] - o[0], px[1] - o[1]], ey = [py[0] - o[0], py[1] - o[1]];
        var lx = Math.sqrt(ex[0] * ex[0] + ex[1] * ex[1]) || 1, ly = Math.sqrt(ey[0] * ey[0] + ey[1] * ey[1]) || 1;
        var dx = (ex[0] * d[0] + ex[1] * d[1]) / lx, dy = (ey[0] * d[0] + ey[1] * d[1]) / ly;
        if (Math.abs(dx) >= Math.abs(dy)) return { off: [dx >= 0 ? W : -W, 0], len: W * lx };   // len: on-screen px
        return { off: [0, dy >= 0 ? H : -H], len: H * ly };
    }
    // a position offset given in comp space (2D math fallback) → the layer's parent space
    function toParentSpace(L, t, off) {
        if (!L.parent) return off;
        try {
            var P = L.parent, o = compPoint(P, t, 0, 0), px = compPoint(P, t, 1, 0), py = compPoint(P, t, 0, 1);
            var a = px[0] - o[0], b = px[1] - o[1], c = py[0] - o[0], e = py[1] - o[1], det = a * e - c * b;
            if (Math.abs(det) < 1e-9) return off;
            return [(off[0] * e - off[1] * c) / det, (a * off[1] - b * off[0]) / det];
        } catch (eX) { return off; }
    }
    // the Position change [x, y] that moves L by `off` ON SCREEN — measured by AE (parent, 3D, camera, perspective)
    function screenMove(L, t, off) {
        if (!in3D(L)) return { off: toParentSpace(L, t, off), how: "2D" };
        var comp = L.containingComp, pos = [getPos(L, 0, t), getPos(L, 1, t), getPos(L, 2, t)];
        var k = Math.max(comp.width, comp.height) * 0.1;
        function screenOf(list) {
            return probeComp(comp, t, function () {
                var e = [], i, Ls = "thisComp.layer(" + L.index + ")";
                // Position lives in the parent's space, or world space when there is no parent
                var head = L.parent ? "thisComp.layer(" + L.parent.index + ").toComp(" : Ls + ".toComp(" + Ls + ".fromWorld(";
                var tail = L.parent ? ")" : "))";
                for (i = 0; i < list.length; i++) e.push(head + vecStr(list[i]) + tail);
                return e;
            });
        }
        var m = screenOf([pos, [pos[0] + k, pos[1], pos[2]], [pos[0], pos[1] + k, pos[2]]]);
        if (!m) return { off: toParentSpace(L, t, off), how: "2D (" + (probeNote || "no probe") + ")" };
        var a = (m[1][0] - m[0][0]) / k, b = (m[1][1] - m[0][1]) / k, c = (m[2][0] - m[0][0]) / k, e = (m[2][1] - m[0][1]) / k;
        var det = a * e - c * b;
        var raw = "J " + Math.round(a * 100) / 100 + "," + Math.round(b * 100) / 100 + "," + Math.round(c * 100) / 100 + "," + Math.round(e * 100) / 100;
        if (Math.abs(det) < 1e-6) return { off: toParentSpace(L, t, off), how: "2D (flat " + raw + ")" };
        var u = (off[0] * e - off[1] * c) / det, v = (a * off[1] - b * off[0]) / det;
        // perspective: a straight line in 3D isn't uniform on screen → stretch until the screen move is long enough
        var want = Math.sqrt(off[0] * off[0] + off[1] * off[1]);
        for (var it = 0; it < 5 && want > 0; it++) {
            var r = screenOf([[pos[0] + u, pos[1] + v, pos[2]]]);
            if (!r) break;
            var got = ((r[0][0] - m[0][0]) * off[0] + (r[0][1] - m[0][1]) * off[1]) / want; // along the wanted direction
            if (got <= 0) break;
            if (Math.abs(got - want) < 0.5) break;
            var f = Math.min(4, want / got); u *= f; v *= f;
        }
        return { off: [u, v], how: "AE " + raw };
    }

    // Reveal with a mask — the Precomp look without a precomp: a mask the size of the content stays put on screen
    // (a window) and the layer slides in through it from `dir`. The mask follows an expression that cancels the slide,
    // so it stays still while the layer moves; after the slide it rides with the layer again. Rotation / flip safe.
    var REVEAL_MASK = "MOKIT Reveal";
    // rel: end of the slide, in seconds after the layer's start — so the mask still fits when the layer is moved in time
    function revealMaskExpr(box, dl, off, rel) {
        return [
            "// MOKIT Reveal — a fixed window: the layer slides through this mask, then the mask rides along with the layer",
            "// (the slide ends " + (Math.round(rel * 1000) / 1000) + " s after the layer's start; moved only the keys? reveal again)",
            "var B = " + JSON2(box) + ";                    // the window, layer space, layer at rest",
            "var DL = " + JSON2(dl) + ", OFF = " + JSON2(off) + ", T2 = startTime + " + (Math.round(rel * 100000) / 100000) + ";",
            "var P = transform.position, d = sub(P.valueAtTime(Math.min(time, T2)), P.valueAtTime(T2));",
            "var k = (d[0] * OFF[0] + d[1] * OFF[1]) / (OFF[0] * OFF[0] + OFF[1] * OFF[1]);   // 1 = slide start … 0 = at rest",
            "var pts = [];",
            "for (var i = 0; i < B.length; i++) pts.push([B[i][0] - k * DL[0], B[i][1] - k * DL[1]]);",
            "createPath(pts, [], [], true)"
        ].join("\n");
    }
    function JSON2(v) {   // small arrays of numbers → text
        if (v instanceof Array) { var o = []; for (var i = 0; i < v.length; i++) o.push(JSON2(v[i])); return "[" + o.join(", ") + "]"; }
        return String(Math.round(v * 1000) / 1000);
    }
    function revealMask(comp, ls, dir, t, frames, inInf) {
        var d = SCREEN_DIR[dir], fd = comp.frameDuration, t2 = t + frames * fd, n = 0, replaced = 0, i, k;
        for (i = 0; i < ls.length; i++) {
            var L = ls[i];
            if (L.locked || isCamOrLight(L) || !hasBounds(L)) continue;
            var mp = L.property("ADBE Mask Parade");
            // a new reveal replaces an earlier MOKIT reveal mask
            for (k = mp.numProperties; k >= 1; k--) if (mp.property(k).name === REVEAL_MASK) { mp.property(k).remove(); replaced++; }
            mp = L.property("ADBE Mask Parade");
            var others = false;
            for (k = 1; k <= mp.numProperties; k++) { try { var mm = mp.property(k).maskMode; if (mm !== MaskMode.NONE && mm !== MaskMode.SUBTRACT) others = true; } catch (eM) {} }
            clearPosRange(L, t, t2);                                   // an earlier slide would leave the layer off its place
            var r = lifeRect(L, t, L.outPoint, true);                 // everything the layer shows from now on (strokes too)
            if (!(r.width > 0 || r.height > 0)) continue;
            // which layer axis runs along the screen direction (rotation / flip safe); lx / ly = screen px per layer unit
            var horiz = d[0] !== 0, startAtMin = d[0] < 0 || d[1] < 0, lx = 1, ly = 1;
            try {
                var o = compPoint(L, t, 0, 0), px = compPoint(L, t, 1, 0), py = compPoint(L, t, 0, 1);
                var ex = [px[0] - o[0], px[1] - o[1]], ey = [py[0] - o[0], py[1] - o[1]];
                lx = Math.sqrt(ex[0] * ex[0] + ex[1] * ex[1]) || 1; ly = Math.sqrt(ey[0] * ey[0] + ey[1] * ey[1]) || 1;
                var dx = (ex[0] * d[0] + ex[1] * d[1]) / lx, dy = (ey[0] * d[0] + ey[1] * d[1]) / ly;
                if (Math.abs(dx) >= Math.abs(dy)) { horiz = true; startAtMin = dx < 0; }
                else { horiz = false; startAtMin = dy < 0; }
            } catch (eA) {}
            // window = content + 1.5 screen px all round (soft edges aren't shaved);
            // the slide is 2 screen px longer than the window (no sliver on the first frame)
            var padX = 1.5 / lx, padY = 1.5 / ly;
            var x0 = r.left - padX, y0 = r.top - padY, x1 = r.left + r.width + padX, y1 = r.top + r.height + padY;
            var len = horiz ? (x1 - x0) + 2 / lx : (y1 - y0) + 2 / ly;
            if (len < 1) len = 1;
            var dl = horiz ? [startAtMin ? -len : len, 0] : [0, startAtMin ? -len : len];
            var p0 = toParent(L, t, 0, 0), p1 = toParent(L, t, dl[0], dl[1]);
            var off = [p1[0] - p0[0], p1[1] - p0[1]];              // the same slide as a Position change
            var box = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
            var m = L.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
            m.name = REVEAL_MASK;
            try { m.maskMode = others ? MaskMode.INTERSECT : MaskMode.ADD; } catch (eMode) {}
            var ms = L.property("ADBE Mask Parade").property(REVEAL_MASK).property("ADBE Mask Shape");
            var still = new Shape(); still.vertices = box; still.closed = true;
            ms.setValue(still);
            ms.expression = revealMaskExpr(box, dl, off, t2 - L.startTime);
            animateOffset(L, off, t, t2, inInf);
            n++;
        }
        if (!n) stop("Select unlocked layers with visible content (not camera / light).");
        var res = { ok: true, count: n, note: "no precomp · slides through a fixed \"" + REVEAL_MASK + "\" mask" };
        if (replaced) res.msg = replaced + " earlier reveal mask" + (replaced === 1 ? "" : "s") + " replaced";
        return res;
    }

    // mode: false / "precomp" = precompose and slide · true / "layer" = slide in place · "mask" = mask wipe
    API.reveal = function (dir, frames, inInf, inPlace) {
        frames = frames || 20;
        inInf = (inInf === undefined || inInf === null) ? 100 : inInf;
        var DIRN = { left: "Left", right: "Right", top: "Top", bottom: "Bottom" };
        if (inPlace === "mask") return run("Reveal (mask) from " + (DIRN[dir] || dir), function () {
            if (!DIRN[dir]) stop("Direction: left, right, top or bottom.");
            var comp = getComp(), t = comp.time;
            return revealMask(comp, byIndex(getSel(comp, 1)), dir, t, frames, clamp(inInf, 0.1, 100));
        });
        var grouped = inPlace === "layer-grouped";
        if (inPlace === "layer" || grouped) inPlace = true;
        if (inPlace === "precomp") inPlace = false;
        return run("Reveal from " + (DIRN[dir] || dir), function () {
            if (!DIRN[dir]) stop("Direction must be left, right, top or bottom.");
            var comp = getComp(), t = comp.time;
            var ls = byIndex(getSel(comp, 1));
            if (inPlace) return revealInPlace(comp, ls, dir, t, frames, clamp(inInf, 0.1, 100), grouped);
            var idxs = [], i;
            for (i = 0; i < ls.length; i++) {
                if (ls[i].locked || !hasBounds(ls[i]) || t >= ls[i].outPoint) continue; // skip layers that ended before the CTI
                idxs.push(ls[i].index);
            }
            if (!idxs.length) stop("Select unlocked layers with visible content (not camera / light).");

            var made = [], thin = [], dbgs = [], stuck = [];
            for (i = 0; i < idxs.length; i++) {
                var src = comp.layer(idxs[i]);
                var info = null;
                if (src.source) { try { info = precompFootage(comp, idxs[i], t); } catch (eF) { info = null; } }
                if (!info) info = precompVector(comp, idxs[i], t);
                if (!info) continue;
                var W = info.pre.width, H = info.pre.height;
                var sl = screenSlide(info.pl, t, dir, W, H);       // screen direction, even on rotated / flipped layers
                dbgs.push("precomp \"" + info.pre.name + "\" " + W + "×" + H + " · inner [" + layerKind(info.inner) + "] · slide axis len " + Math.round(sl.len) + " · " +
                          animateOffset(info.inner, sl.off, info.tl, info.tl + frames * info.pre.frameDuration, clamp(inInf, 0.1, 100)));
                if (sl.len < 12) thin.push(info.pl.name);           // e.g. a vertical line revealed from the side
                if (info.fxMoved === -1 || info.masksMoved === -1) stuck.push(info.pl.name);
                made.push(info.pl);
            }
            var sel = comp.selectedLayers;
            for (i = 0; i < sel.length; i++) sel[i].selected = false;
            for (i = 0; i < made.length; i++) made[i].selected = true;
            if (!made.length) stop("Nothing to reveal (empty layer bounds).");
            var res = { ok: true, count: made.length, dbg: dbgs.join(" | ") };
            if (thin.length) res.msg = thin.join(", ") + ": only a few px wide that way — the slide is barely visible. " +
                                       "Use the other direction, or the Layer / Mask mode";
            if (stuck.length) res.msg = (res.msg ? res.msg + " · " : "") + stuck.join(", ") + ": some effects / masks stayed inside the precomp";
            return res;
        });
    };

    // =====================================================================
    // UI
    // =====================================================================
    // =====================================================================
    // 9. Pack into largest
    // =====================================================================
    // layer-space point → comp space, following the parent chain (2D)
    function compPoint(L, t, x, y) {
        var p = toParent(L, t, x, y);
        return L.parent ? compPoint(L.parent, t, p[0], p[1]) : p;
    }
    // ---- masks: the visible area is the masks' bounding box (Add / Intersect masks, not inverted) ----
    function maskBox(L, time) {
        var mp;
        try { mp = L.property("ADBE Mask Parade"); } catch (e) { return null; }
        if (!mp || !mp.numProperties) return null;
        var b = { l: Infinity, t: Infinity, r: -Infinity, b: -Infinity }, any = false;
        for (var i = 1; i <= mp.numProperties; i++) {
            var m = mp.property(i);
            try { if (m.maskMode === MaskMode.NONE || m.maskMode === MaskMode.SUBTRACT || m.inverted) continue; } catch (eM) { continue; }
            var sh, grow = 0;
            try { sh = m.property("ADBE Mask Shape").valueAtTime(time, false); } catch (eS) { continue; }
            try { grow = Math.max(0, m.property("ADBE Mask Offset").valueAtTime(time, false)); } catch (eO) {}
            try { var f = m.property("ADBE Mask Feather").valueAtTime(time, false); grow += Math.max(f[0], f[1]) / 2; } catch (eF) {}
            var V = sh.vertices, I = sh.inTangents, O = sh.outTangents;
            for (var k = 0; k < V.length; k++) {
                var pts = [V[k], [V[k][0] + I[k][0], V[k][1] + I[k][1]], [V[k][0] + O[k][0], V[k][1] + O[k][1]]];
                for (var j = 0; j < 3; j++) {
                    b.l = Math.min(b.l, pts[j][0] - grow); b.r = Math.max(b.r, pts[j][0] + grow);
                    b.t = Math.min(b.t, pts[j][1] - grow); b.b = Math.max(b.b, pts[j][1] + grow);
                }
                any = true;
            }
        }
        if (!any) return null;
        return { left: b.l, top: b.t, width: b.r - b.l, height: b.b - b.t };
    }
    // content rect, cut down to the masks when the layer has any
    function visibleRect(L, time, extents) {
        var r = L.sourceRectAtTime(time, extents), m = maskBox(L, time);
        if (!m) return r;
        var l = Math.max(r.left, m.left), tp = Math.max(r.top, m.top);
        var rt = Math.min(r.left + r.width, m.left + m.width), bt = Math.min(r.top + r.height, m.top + m.height);
        if (rt - l < 1 || bt - tp < 1) return r;
        return { left: l, top: tp, width: rt - l, height: bt - tp, masked: true };
    }
    function shiftMasks(L, dx, dy) {
        try {
            var mp = L.property("ADBE Mask Parade");
            for (var i = 1; i <= mp.numProperties; i++) {
                var p = mp.property(i).property("ADBE Mask Shape");
                var mv = function (v) {
                    var a = v.vertices, out = [];
                    for (var k = 0; k < a.length; k++) out.push([a[k][0] + dx, a[k][1] + dy]);
                    v.vertices = out; return v;
                };
                if (p.numKeys > 0) { for (var k = 1; k <= p.numKeys; k++) p.setValueAtKey(k, mv(p.keyValue(k))); }
                else p.setValue(mv(p.value));
            }
        } catch (e) {}
    }

    // 3D layers: where the corners really land on screen (camera, depth, X/Y rotation, parents) —
    // asked from AE itself with toComp() on a temporary null, then removed
    function projectedBounds(L, t, r) {
        var comp = L.containingComp, tmp = null, out = null;
        try {
            tmp = comp.layers.addNull();
            tmp.enabled = false;
            tmp.property("ADBE Effect Parade").addProperty("ADBE Point Control");
            tmp.property("ADBE Effect Parade").addProperty("ADBE Point Control");
            var l = r.left, tp = r.top, rt = r.left + r.width, bt = r.top + r.height;
            var head = "L = thisComp.layer(" + L.index + ");\n" +
                       "c = [L.toComp([" + l + ", " + tp + ", 0]), L.toComp([" + rt + ", " + tp + ", 0]), " +
                       "L.toComp([" + l + ", " + bt + ", 0]), L.toComp([" + rt + ", " + bt + ", 0])];\n";
            var pMin = tmp.property("ADBE Effect Parade").property(1).property(1);
            var pMax = tmp.property("ADBE Effect Parade").property(2).property(1);
            pMin.expression = head + "[Math.min(c[0][0], c[1][0], c[2][0], c[3][0]), Math.min(c[0][1], c[1][1], c[2][1], c[3][1])]";
            pMax.expression = head + "[Math.max(c[0][0], c[1][0], c[2][0], c[3][0]), Math.max(c[0][1], c[1][1], c[2][1], c[3][1])]";
            tmp.property("ADBE Effect Parade").addProperty("ADBE Point Control");   // known-answer check
            pMin = tmp.property("ADBE Effect Parade").property(1).property(1);
            pMax = tmp.property("ADBE Effect Parade").property(2).property(1);
            var pCal = tmp.property("ADBE Effect Parade").property(3).property(1);
            pCal.expression = "[123.25, 456.5]";
            var mn = pMin.valueAtTime(t, false), mx = pMax.valueAtTime(t, false), cal = pCal.valueAtTime(t, false);
            var bad = Math.abs(cal[0] - 123.25) > 1e-3 || Math.abs(cal[1] - 456.5) > 1e-3;
            try { bad = bad || !!(pMin.expressionError || pMax.expressionError); } catch (eE) {}
            if (!bad && isFinite(mn[0]) && isFinite(mx[0])) out = { l: mn[0], t: mn[1], r: mx[0], b: mx[1] };
        } catch (e) { out = null; }
        try { if (tmp) tmp.remove(); } catch (eR) {}
        return out;
    }

    // give a fresh precomp (still the original comp's size) the same 3D view as the original comp:
    // copies of its enabled cameras and lights, or — no camera — a camera equal to AE's default view
    function copyViewInto(comp, pre, cameraAlreadyInside) {
        var added = 0, cams = 0, parented = 0, failed = 0, i;
        for (i = comp.numLayers; i >= 1; i--) {                     // bottom-up: copies land on top → same order
            var L = comp.layer(i);
            if (!((L instanceof CameraLayer) || (L instanceof LightLayer))) continue;
            if (!L.enabled) continue;
            try {
                L.copyToComp(pre);
                added++;
                if (L instanceof CameraLayer) cams++;
                if (L.parent) parented++;
            } catch (e) { failed++; }
        }
        if (!cams && !cameraAlreadyInside) {
            // AE's view without a camera = a 50 mm camera: zoom = width / 0.72, looking at the comp centre
            var zoom = comp.width / 0.72, cx = comp.width / 2, cy = comp.height / 2;
            var cam = pre.layers.addCamera("MOKIT View", [cx, cy]);
            try { cam.property("ADBE Camera Options Group").property("ADBE Camera Zoom").setValue(zoom); } catch (eZ) {}
            try { tr(cam).property("ADBE Position").setValue([cx, cy, -zoom]); } catch (eP) {}
            try { tr(cam).property("ADBE Anchor Point").setValue([cx, cy, 0]); } catch (eA) {}
            try { cam.moveToBeginning(); } catch (eM) {}
            added++;
        }
        var msg = null;
        if (parented) msg = parented + " camera / light was parented to another layer — check the 3D view";
        if (failed) msg = "couldn't copy " + failed + " camera / light — 3D view may differ";
        return { added: added, msg: msg };
    }

    // on-screen box of a layer; extents = true so shape / text strokes count toward the size
    // tight box WITHOUT rendering anything (v1.76 read pixels with sampleImage — that could crash AE's renderer):
    // shape layers = the shapes' own geometry + half of the widest stroke (AE's "extents" box adds extra room
    // for miter joins, which is what left a margin around stroked circles). Everything else: AE's box as is.
    function shapeStrokeMax(g, scale, t) {
        var m = 0, n = 0, i;
        try { n = g.numProperties; } catch (e0) { return 0; }
        for (i = 1; i <= n; i++) {
            var p; try { p = g.property(i); } catch (e1) { continue; }
            if (!p) continue;
            try { if (p.enabled === false) continue; } catch (e2) {}
            var mn = p.matchName;
            if (mn === "ADBE Vector Graphic - Stroke" || mn === "ADBE Vector Graphic - G-Stroke") {
                try { m = Math.max(m, p.property("ADBE Vector Stroke Width").valueAtTime(t, false) * scale); } catch (e3) {}
            } else if (mn === "ADBE Vector Group") {
                var sc = scale;
                try { var gs = p.property("ADBE Vector Transform Group").property("ADBE Vector Scale").valueAtTime(t, false); sc = scale * Math.max(Math.abs(gs[0]), Math.abs(gs[1])) / 100; } catch (e4) {}
                m = Math.max(m, shapeStrokeMax(p.property("ADBE Vectors Group"), sc, t));
            } else if (p.numProperties !== undefined && mn !== "ADBE Vector Transform Group") {
                try { if (p.propertyType !== PropertyType.PROPERTY) m = Math.max(m, shapeStrokeMax(p, scale, t)); } catch (e5) {}
            }
        }
        return m;
    }
    function tightRect(L, t, r) {
        try {
            if (!(L instanceof ShapeLayer)) return r;
            var g = L.sourceRectAtTime(t, false);                       // the shapes alone, no stroke
            if (!(g.width > 0 || g.height > 0)) return r;
            var h = shapeStrokeMax(L.property("ADBE Root Vectors Group"), 1, t) / 2;
            var out = { left: g.left - h, top: g.top - h, width: g.width + 2 * h, height: g.height + 2 * h };
            // never larger than AE's own box (rounded corners / caps can only be smaller than that)
            var l = Math.max(out.left, r.left), tp = Math.max(out.top, r.top);
            var rr = Math.min(out.left + out.width, r.left + r.width), bb = Math.min(out.top + out.height, r.top + r.height);
            if (rr > l && bb > tp) return { left: l, top: tp, width: rr - l, height: bb - tp };
        } catch (e) {}
        return r;
    }
    function compBounds(L, t, useMasks, tight) {
        var r = useMasks ? visibleRect(L, t, true) : L.sourceRectAtTime(t, true);
        if (tight) r = tightRect(L, t, r);
        if (L.threeDLayer) {
            var pb = projectedBounds(L, t, r);
            if (pb) { pb.w = pb.r - pb.l; pb.h = pb.b - pb.t; return pb; }
        }
        var xs = [r.left, r.left + r.width], ys = [r.top, r.top + r.height];
        var b = { l: Infinity, t: Infinity, r: -Infinity, b: -Infinity };
        for (var i = 0; i < 2; i++) {
            for (var j = 0; j < 2; j++) {
                var p = compPoint(L, t, xs[i], ys[j]);
                b.l = Math.min(b.l, p[0]); b.r = Math.max(b.r, p[0]);
                b.t = Math.min(b.t, p[1]); b.b = Math.max(b.b, p[1]);
            }
        }
        b.w = b.r - b.l; b.h = b.b - b.t;
        return b;
    }

    // mode "largest": comp = the largest selected layer · "bottom": comp = the lowest selected layer in the stack
    // · "fit": comp = all selected layers together
    // Pack with ONE layer: like Reveal's precomp — inside a neutral 2D layer, outside the precomp layer
    // keeps the layer's transforms and keyframes (scale, rotation, position, opacity…) and its 3D switch.
    // Text / shape: the box covers what the layer shows over its whole life. Footage: the source size.
    var VECTOR_EXT = { ai: 1, eps: 1, pdf: 1, svg: 1 };
    function packSingle(comp, L, pad, mode) {
        var nm = precompName([L], L.name), is3D = L.threeDLayer, info, pl, pre, inner;
        var tIn = L.inPoint, tOut = L.outPoint;
        if (!L.source) {                                           // text / shape
            info = precompVector(comp, L.index, tIn, { name: nm, tIn: tIn, tOut: tOut, pad: pad, collapse: true });
            if (!info) stop("The layer has no visible size.");
            pl = info.pl; pre = info.pre; inner = info.inner;
        } else {                                                   // footage / solid / precomp: "Leave all attributes"
            var idx = L.index, ext = "";
            try { var fn = L.source.mainSource.file.name; ext = fn.substr(fn.lastIndexOf(".") + 1).toLowerCase(); } catch (eX) {}
            var crisp = !!VECTOR_EXT[ext] || L.collapseTransformation;  // .ai / .eps / .pdf / .svg: keep them sharp
            pre = comp.layers.precompose([idx], nm, false);
            filePrecomp(pre);
            pl = comp.layer(idx); inner = pre.layer(1);
            retimePrecomp(pre, pl, tIn, tOut);
            if (inner.threeDLayer) inner.threeDLayer = false;
            if (is3D && !pl.threeDLayer) pl.threeDLayer = true;
            if (crisp) { try { inner.collapseTransformation = true; pl.collapseTransformation = true; } catch (eC) {} }
            separatePos(pl);
        }
        deselectAll(comp);
        pl.selected = true;
        var note = "\"" + pre.name + "\" · " + pre.width + "×" + pre.height + " · transforms kept on the precomp layer";
        if (is3D) note += " · 3D outside, 2D inside";
        var res = { ok: true, count: 1, unit: "layer", note: note };
        var left = [];
        if (info && info.styled && !info.stylesMoved) left.push("layer styles");
        if (info && info.fxMoved === -1) left.push("effects");
        if (info && info.masksMoved === -1) left.push("masks");
        if (left.length) res.msg = left.join(" / ") + " could not be moved (left inside)";
        return res;
    }

    API.pack = function (mode, pad) {
        try { cleanProbes(); } catch (eCP) {}
        var fit = mode === "fit", bottom = mode === "bottom";
        pad = Math.max(0, pad || 0);
        return run(fit ? "Pack to Fit All" : (bottom ? "Pack into Bottom layer" : "Pack into Largest"), function () {
            var comp = getComp(), t = comp.time;
            var ls = byIndex(getSel(comp, 1));
            var i, big = null, bigB = null, area = -1, low = null, lowB = null;
            var all = { l: Infinity, t: Infinity, r: -Infinity, b: -Infinity };
            for (i = 0; i < ls.length; i++) {
                if (ls[i].locked) stop("Unlock layers first: " + ls[i].name);
                if (!hasBounds(ls[i])) continue;
                var b = compBounds(ls[i], t, false, true), a = b.w * b.h;      // tight: the pixels that are really there
                if (a <= 0) continue;
                if (a > area) { area = a; big = ls[i]; bigB = b; }
                low = ls[i]; lowB = b;                   // sorted top → bottom, so the last one is the lowest
                all.l = Math.min(all.l, b.l); all.r = Math.max(all.r, b.r);
                all.t = Math.min(all.t, b.t); all.b = Math.max(all.b, b.b);
            }
            if (!big || area <= 0) stop("No selected layer has a visible size.");
            if (bottom) { big = low; bigB = lowB; }
            var nVis = 0;
            for (i = 0; i < ls.length; i++) if (hasBounds(ls[i]) && !isCamOrLight(ls[i])) nVis++;
            if (nVis === 1 && ls.length === 1) return packSingle(comp, big, pad, mode);
            var bigName = big.name;
            var packName = precompName(ls, bigName);   // ask / decide first, before anything changes
            if (fit) bigB = all;
            bigB = { l: bigB.l - pad, t: bigB.t - pad, r: bigB.r + pad, b: bigB.b + pad };

            // 3D layers: AE cameras always look through the comp centre (no lens shift), so a precomp cut
            // off-centre can't show depth the same way → keep the original centre: box made symmetric around it
            var any3D = false, hasCamSel = false;
            for (i = 0; i < ls.length; i++) { if (ls[i].threeDLayer) any3D = true; if (ls[i] instanceof CameraLayer) hasCamSel = true; }
            var clipBox = null, sym = false;
            if (any3D) {
                var ccx = comp.width / 2, ccy = comp.height / 2;
                var hw = Math.ceil(Math.max(ccx - bigB.l, bigB.r - ccx, 2));
                var hh = Math.ceil(Math.max(ccy - bigB.t, bigB.b - ccy, 2));
                if (!fit) clipBox = { l: bigB.l, t: bigB.t, r: bigB.r, b: bigB.b };   // Largest / Bottom still clip to their box
                bigB = { l: ccx - hw, t: ccy - hh, r: ccx + hw, b: ccy + hh };
                sym = true;
            }

            // parents outside the selection can't follow into the precomp → unparent, keeping the look
            var inSel = {};
            for (i = 0; i < ls.length; i++) inSel[ls[i].index] = true;
            for (i = 0; i < ls.length; i++) {
                if (ls[i].parent && !inSel[ls[i].parent.index]) ls[i].parent = null;
            }

            var x0 = sym ? bigB.l : Math.floor(bigB.l), y0 = sym ? bigB.t : Math.floor(bigB.t);   // symmetric: centre must stay exact
            var W = Math.max(4, Math.round(sym ? bigB.r - bigB.l : Math.ceil(bigB.r - x0)));
            var H = Math.max(4, Math.round(sym ? bigB.b - bigB.t : Math.ceil(bigB.b - y0)));
            if (W > 30000 || H > 30000) stop("The largest layer is bigger than a comp can be (30000 px).");

            var idxs = [];
            for (i = 0; i < ls.length; i++) idxs.push(ls[i].index);

            // layer styles: styles can't be merged, so the LARGEST styled layer's styles move onto the precomp layer;
            // any other styled layers keep theirs inside
            var styles = null, stylesMsg = null, styledIdx = -1, styledName = "";
            if (API.stylesOut) {
                var bestA = -1, othersStyled = 0;
                for (i = 0; i < ls.length; i++) {
                    if (!hasLayerStyles(ls[i]) || !hasBounds(ls[i])) continue;
                    var sbx = compBounds(ls[i], t), sa = sbx.w * sbx.h;
                    if (sa > bestA) { bestA = sa; styledIdx = i; }
                }
                if (styledIdx >= 0) {
                    styledName = ls[styledIdx].name;
                    for (i = 0; i < ls.length; i++) if (i !== styledIdx && hasLayerStyles(ls[i])) othersStyled++;
                    styles = copyStyles(comp, ls[styledIdx]);
                    if (othersStyled) stylesMsg = othersStyled + " other styled layer" + (othersStyled === 1 ? "" : "s") + " kept inside";
                }
            }
            var tIn = Infinity, tOut = -Infinity;
            for (i = 0; i < ls.length; i++) { tIn = Math.min(tIn, ls[i].inPoint); tOut = Math.max(tOut, ls[i].outPoint); }
            var pre = comp.layers.precompose(idxs, packName, true);
            filePrecomp(pre);
            // 3D layers need the same view inside the precomp: copy the comp's cameras & lights,
            // or (no camera) a camera that matches AE's default view of the original comp
            var nView = 0, viewMsg = null;
            if (any3D) {
                var r3 = copyViewInto(comp, pre, hasCamSel);
                nView = r3.added; viewMsg = r3.msg;
            }
            setCompSize(pre, W, H);
            retimePrecomp(pre, comp.layer(idxs[0]), tIn, tOut);

            // shift root layers so the largest layer's box starts at the comp's top-left
            var d = [-x0, -y0];
            for (i = 1; i <= pre.numLayers; i++) {
                var L = pre.layer(i);
                if (L.parent) continue; // children follow their parent
                offsetPosition(L, d);
                if (isCamOrLight(L)) { try { offsetProp(tr(L).property("ADBE Anchor Point"), d); } catch (eP) {} } // point of interest
            }

            // place the precomp layer exactly over the old box
            var pl = comp.layer(idxs[0]);
            var PT = tr(pl);
            var av = copy(PT.property("ADBE Anchor Point").value); av[0] = W / 2; av[1] = H / 2;
            PT.property("ADBE Anchor Point").setValue(av);
            var pv = copy(PT.property("ADBE Position").value); pv[0] = x0 + W / 2; pv[1] = y0 + H / 2;
            PT.property("ADBE Position").setValue(pv);
            separatePos(pl);
            // Largest with 3D layers: the precomp is centred on the original comp, so clip to the real box with a mask
            if (clipBox) {
                var mL = clipBox.l - x0, mT = clipBox.t - y0, mR = clipBox.r - x0, mB = clipBox.b - y0;
                if (mL > 0.5 || mT > 0.5 || mR < W - 0.5 || mB < H - 0.5) {
                    var mk = pl.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
                    mk.name = bottom ? "Bottom box" : "Largest box";
                    var sh = new Shape();
                    sh.vertices = [[mL, mT], [mR, mT], [mR, mB], [mL, mB]];
                    sh.closed = true;
                    mk.property("ADBE Mask Shape").setValue(sh);
                }
            }
            // inner layers keep the original stacking order → the styled layer is pre.layer(its position + 1),
            // after any cameras / lights that were added at the top
            var styledInner = null;
            if (styles) {
                try { styledInner = pre.layer(styledName); } catch (eN) { styledInner = null; }
                if (!styledInner || isCamOrLight(styledInner)) styledInner = pre.layer(styledIdx + 1 + nView);
            }
            var stylesMoved = styles ? pasteStyles(comp, pl, styledInner, styles) : false;

            var sel = comp.selectedLayers;
            for (i = 0; i < sel.length; i++) sel[i].selected = false;
            pl.selected = true;
            var res = { ok: true, count: idxs.length, unit: "layer", note: "\"" + packName + "\" · " + W + "×" + H };
            if (stylesMoved) res.note += " · styles of " + styledName + " moved out";
            else if (styles) stylesMsg = "layer styles could not be moved (left inside)";
            if (any3D) res.note += " · 3D view kept (" + nView + " camera / light)";
            var msgs = [];
            if (stylesMsg) msgs.push(stylesMsg);
            if (viewMsg) msgs.push(viewMsg);
            if (msgs.length) res.msg = msgs.join(" · ");
            return res;
        });
    };

    // =====================================================================
    // 11. Split shapes — one shape layer per group / path
    // =====================================================================
    var DRAWABLE = {
        "ADBE Vector Group": true, "ADBE Vector Shape - Group": true, "ADBE Vector Shape - Rect": true,
        "ADBE Vector Shape - Ellipse": true, "ADBE Vector Shape - Star": true
    };
    function shapeRoot(L) { try { return L.property("ADBE Root Vectors Group"); } catch (e) { return null; } }
    function drawablesIn(g) {
        var r = [];
        for (var i = 1; i <= g.numProperties; i++) if (DRAWABLE[g.property(i).matchName]) r.push(i);
        return r;
    }
    function contentsAt(L, path) {
        var g = shapeRoot(L);
        for (var i = 0; i < path.length; i++) g = g.property(path[i]).property("ADBE Vectors Group");
        return g;
    }
    API.splitShapesCenter = true;
    API.splitShapesKeep = false;
    // ---------- leftovers of a crash: MOKIT's temporary measuring nulls ----------
    // If AE dies in the middle of a measurement, the hidden helper null is saved with the project. The pixel
    // reader from v1.76–1.79 (sampleImage) can then make AE render heavily again → remove such nulls.
    // Only MOKIT's own helpers are touched: a disabled null whose Point Control expressions carry MOKIT's marks.
    function isMokitProbe(L) {
        try {
            if (!L.nullLayer || L.enabled) return false;
            var fx = L.property("ADBE Effect Parade"), n = fx.numProperties, hit = false;
            if (!n) return false;
            for (var i = 1; i <= n; i++) {
                var e = fx.property(i);
                if (e.matchName !== "ADBE Point Control") return false;
                var ex = String(e.property(1).expression || "");
                if (ex.indexOf("sampleImage(") >= 0 && ex.indexOf("EPS = 1e-5") >= 0) hit = true;          // pixel reader
                else if (ex === "[123.25, 456.5]" || ex === "[-77.75, 31.125]") hit = true;             // screen probe checks
            }
            return hit;
        } catch (e) { return false; }
    }
    function cleanProbes() {
        var removed = 0;
        try {
            if (!app.project) return 0;
            for (var i = 1; i <= app.project.numItems; i++) {
                var it = app.project.item(i);
                if (!(it instanceof CompItem)) continue;
                for (var k = it.numLayers; k >= 1; k--) {
                    var L = it.layer(k);
                    if (!L.nullLayer || L.enabled) continue;                 // cheap test first
                    if (isMokitProbe(L)) { try { L.locked = false; L.remove(); removed++; } catch (eR) {} }
                }
            }
        } catch (e) {}
        return removed;
    }
    API.cleanProbes = function () {
        return run("Remove MOKIT helper leftovers", function () {
            var n = cleanProbes();
            return { ok: true, count: n, unit: "leftover helper", note: n ? "removed" : "none found" };
        });
    };
    API._cleanLater = function () {
        try {
            if (!app.project || !app.project.numItems) return;
            app.beginUndoGroup(NAME + ": remove helper leftovers");
            var n = cleanProbes();
            app.endUndoGroup();
            if (n && API.report) API.report("(!) Removed " + n + " leftover MOKIT helper" + (n === 1 ? "" : "s") + " (from a crash)", "warn");
        } catch (e) {}
    };

    // ---------- Unpack: break a precomp back into its layers, same look ----------
    // keepKeys ON : everything still moves — the precomp layer's transform (with its keys) goes onto a null that the
    //               layers hang from; its opacity is carried by an expression; the layers keep their own animation.
    // keepKeys OFF: a still picture of the timeline bar's frame — no null, and no transform keys anywhere.
    var UNPACK_TP = ["ADBE Anchor Point", "ADBE Position", "ADBE Scale", "ADBE Orientation", "ADBE Rotate X", "ADBE Rotate Y", "ADBE Rotate Z"];
    function freezeTransform(L, t) {      // all transform keys → the value at time t
        var T = tr(L), i;
        var list = ["ADBE Anchor Point", "ADBE Position", "ADBE Position_0", "ADBE Position_1", "ADBE Position_2", "ADBE Scale",
                    "ADBE Orientation", "ADBE Rotate X", "ADBE Rotate Y", "ADBE Rotate Z", "ADBE Opacity"];
        for (i = 0; i < list.length; i++) {
            var p = T.property(list[i]);
            if (!p || p.numKeys === 0) continue;
            try { var v = p.valueAtTime(t, true); while (p.numKeys > 0) p.removeKey(1); p.setValue(v); } catch (e) {}
        }
    }
    // copy a layer into comp and return exactly the new layer (copyToComp doesn't say where it puts it):
    // the one layer whose id wasn't there before. Anything less certain → stop before touching any layer.
    function copyOut(I, comp) {
        var before = {}, n0 = comp.numLayers, i, haveIds = true;
        for (i = 1; i <= n0; i++) { var id = comp.layer(i).id; if (id === undefined || id === null) { haveIds = false; break; } before["i" + id] = 1; }
        if (!haveIds) throw new Error("this After Effects has no layer ids — Unpack needs AE 2022 or later");
        I.copyToComp(comp);
        if (comp.numLayers !== n0 + 1) throw new Error("couldn't find the copied layer");
        var found = null;
        for (i = 1; i <= comp.numLayers; i++) {
            var L = comp.layer(i);
            if (!before["i" + L.id]) { if (found) throw new Error("couldn't tell the copied layer apart"); found = L; }
        }
        if (!found) throw new Error("couldn't find the copied layer");
        return found;
    }
    API.unpackKeep = true;
    API.unpack = function (keepKeys) {
        if (keepKeys === undefined) keepKeys = API.unpackKeep;
        return run("Unpack precomp" + (keepKeys ? "" : " (no keys)"), function () {
            var comp = getComp(), t = comp.time, ls = byIndex(getSel(comp, 1)), made = [], warn = [], skipped = [], n = 0, i, k;
            for (i = 0; i < ls.length; i++) {
                var P = ls[i];
                if (!(P.source instanceof CompItem) || P.locked) continue;
                if (P.timeRemapEnabled) { skipped.push(P.name + " (time remap)"); continue; }
                var S = P.source, st = P.stretch / 100, copies = [], src = [], locked = [], N = null, opNull = null;
                try {
                // 1) copy the inner layers out (not cameras / lights: they only belonged inside)
                for (k = S.numLayers; k >= 1; k--) {
                    var I = S.layer(k);
                    if (I instanceof CameraLayer || I instanceof LightLayer) { if (warn.join().indexOf("camera") < 0) warn.push("cameras / lights inside were left out"); continue; }
                    var Cp = copyOut(I, comp);                            // the NEW layer, found by its id — never a guess
                    locked.unshift(!!Cp.locked);
                    if (Cp.locked) Cp.locked = false;                    // locked layers can't be moved / retimed — locked again at the end
                    copies.unshift(Cp); src.unshift(I);
                }
                if (!copies.length) { skipped.push(P.name + " (empty)"); continue; }
                // 2) same stacking, right above the precomp layer
                for (k = 0; k < copies.length; k++) copies[k].moveBefore(P);
                // 3) time: inner 0 s = the precomp layer's start, stretched like it; only what the precomp showed
                for (k = 0; k < copies.length; k++) {
                    var C = copies[k];
                    C.stretch = C.stretch * st;
                    C.startTime = P.startTime + src[k].startTime * st;
                    var a = Math.max(C.inPoint, P.inPoint), b = Math.min(C.outPoint, P.outPoint);
                    if (b <= a + 1e-6) { C.enabled = false; continue; }
                    C.inPoint = a; C.outPoint = b;
                }
                // 4) parents inside the precomp, without moving anything
                for (k = 0; k < copies.length; k++) {
                    var par = src[k].parent;
                    if (!par) { try { copies[k].parent = null; } catch (e0) {} continue; }
                    for (var j = 0; j < src.length; j++) if (src[j] === par || src[j].index === par.index) {
                        try { copies[k].setParentWithJump(copies[j]); } catch (eP) { try { copies[k].parent = copies[j]; } catch (eP2) {} }
                        break;
                    }
                }
                // 5) the precomp layer's own transform goes into the layers themselves — no null left behind.
                //    Exact when the precomp layer stands still, or only its Position moves (its keys are copied onto
                //    each layer). Animated scale / rotation / anchor (or layers with their own Position keys while the
                //    precomp also moves) can't be merged into one set of keys → only then a null carries the transform.
                var PT = tr(P), fails = [], posSep = PT.property("ADBE Position").dimensionsSeparated;
                var animP = function (pp) { try { return !!pp && (pp.numKeys > 0 || (pp.expressionEnabled && pp.expression !== "")); } catch (eA) { return false; } };
                var posProps = posSep ? [PT.property("ADBE Position_0"), PT.property("ADBE Position_1")].concat(P.threeDLayer ? [PT.property("ADBE Position_2")] : [])
                                      : [PT.property("ADBE Position")];
                var otherAnim = false, posAnim = false, posExpr = false, firstKey = Infinity, nm;
                var OTHER = ["ADBE Anchor Point", "ADBE Scale", "ADBE Orientation", "ADBE Rotate X", "ADBE Rotate Y", "ADBE Rotate Z"];
                for (k = 0; k < OTHER.length; k++) if (animP(PT.property(OTHER[k]))) otherAnim = true;
                for (k = 0; k < posProps.length; k++) {
                    if (posProps[k].numKeys > 0) { posAnim = true; firstKey = Math.min(firstKey, posProps[k].keyTime(1)); }
                    try { if (posProps[k].expressionEnabled && posProps[k].expression !== "") posExpr = true; } catch (eX) {}
                }
                var t0 = posAnim ? firstKey : t;                              // pose to bake = the first Position key (offsets measured there)
                var top = [], topKeyed = false;
                for (k = 0; k < copies.length; k++) if (!copies[k].parent) {
                    top.push(copies[k]);
                    var cpT = tr(copies[k]), cps = cpT.property("ADBE Position");
                    if (animP(cps) || animP(cpT.property("ADBE Position_0")) || animP(cpT.property("ADBE Position_1")) || animP(cpT.property("ADBE Position_2"))) topKeyed = true;
                }
                var useNull = keepKeys && (otherAnim || posExpr || (posAnim && topKeyed));
                var tPose = keepKeys ? t0 : t;                                // the pose that gets baked in
                N = comp.layers.addNull(P.outPoint - P.inPoint);
                N.name = P.name + " (unpacked)";
                N.startTime = P.startTime; N.inPoint = P.inPoint; N.outPoint = P.outPoint;
                N.moveBefore(copies[0]);
                try { N.threeDLayer = P.threeDLayer; } catch (e3) {}
                try { if (P.parent) N.setParentWithJump(P.parent); } catch (eNP) {}
                if (posSep) tr(N).property("ADBE Position").dimensionsSeparated = true;
                var nProps = posSep ? ["ADBE Position_0", "ADBE Position_1"].concat(P.threeDLayer ? ["ADBE Position_2"] : []) : ["ADBE Position"];
                nProps = nProps.concat(OTHER);
                for (k = 0; k < nProps.length; k++) {
                    var sp = PT.property(nProps[k]), dp = tr(N).property(nProps[k]);
                    if (!sp || !dp) continue;
                    if (useNull) copyKeyed(sp, dp, null, fails);
                    else { try { dp.setValue(sp.valueAtTime(tPose, false)); } catch (eV) {} }
                }
                for (k = 0; k < top.length; k++) {
                    if (P.threeDLayer && !top[k].threeDLayer) { try { top[k].threeDLayer = true; } catch (e4) {} }
                    try { top[k].setParentWithJump(N); } catch (eJ) { top[k].parent = N; }
                }
                if (!keepKeys) for (k = 0; k < copies.length; k++) freezeTransform(copies[k], t);
                if (!useNull) {
                    // bake: let go of the (still) null — AE moves every layer's values / keys to the same look
                    for (k = 0; k < top.length; k++) {
                        try { top[k].parent = null; } catch (eU) {}
                        if (P.parent) { try { top[k].parent = P.parent; } catch (eUP) {} }   // keeps following what the precomp followed
                    }
                    // the precomp layer's Position keys → each top layer, shifted to where that layer sits
                    if (keepKeys && posAnim) {
                        for (k = 0; k < top.length; k++) {
                            var TT = tr(top[k]);
                            if (posSep) {
                                if (!TT.property("ADBE Position").dimensionsSeparated) TT.property("ADBE Position").dimensionsSeparated = true;
                                for (var dd = 0; dd < posProps.length; dd++) {
                                    var dpp = tr(top[k]).property("ADBE Position_" + dd);
                                    var offS = dpp.value - posProps[dd].valueAtTime(t0, false);
                                    copyKeyed(posProps[dd], dpp, (function (o) { return function (v) { return v + o; }; })(offS), fails);
                                }
                            } else {
                                if (TT.property("ADBE Position").dimensionsSeparated) TT.property("ADBE Position").dimensionsSeparated = false;
                                var cpp = tr(top[k]).property("ADBE Position"), cv = cpp.value, pv = posProps[0].valueAtTime(t0, false);
                                var offA = [cv[0] - pv[0], cv[1] - pv[1], (cv.length > 2 ? cv[2] : 0) - (pv.length > 2 ? pv[2] : 0)];
                                copyKeyed(posProps[0], cpp, (function (o) { return function (v) { var r = [v[0] + o[0], v[1] + o[1]]; if (v.length > 2) r.push(v[2] + o[2]); return r; }; })(offA), fails);
                            }
                        }
                    }
                    N.remove(); N = null;
                } else {
                    nm = otherAnim ? "its scale / rotation is animated" : posExpr ? "its Position has an expression" : "the layers have their own Position keys too";
                    warn.push(P.name + ": kept on a null (" + nm + ")");
                    made.push(N);
                }
                // opacity isn't passed on by parents: multiplied into every layer
                var op = PT.property("ADBE Opacity"), opAnim = animP(op);
                if (keepKeys && opAnim) {
                    for (k = 0; k < copies.length; k++) {
                        var cop = tr(copies[k]).property("ADBE Opacity");
                        if (!animP(cop) && op.numKeys > 0 && !(op.expressionEnabled && op.expression !== "")) {
                            var c0 = cop.value;
                            copyKeyed(op, cop, (function (c) { return function (v) { return v * c / 100; }; })(c0), fails);
                        } else {
                            // both animate → one small hidden helper keeps the precomp's opacity curve
                            if (!opNull) {
                                opNull = comp.layers.addNull(P.outPoint - P.inPoint);
                                opNull.name = P.name + " (opacity)"; opNull.startTime = P.startTime; opNull.inPoint = P.inPoint; opNull.outPoint = P.outPoint;
                                try { opNull.enabled = false; opNull.shy = true; opNull.guideLayer = true; } catch (eH) {}
                                var ofx = opNull.property("ADBE Effect Parade").addProperty("ADBE Slider Control"); ofx.name = "Precomp Opacity";
                                copyKeyed(op, opNull.property("ADBE Effect Parade").property("Precomp Opacity").property(1), null, fails);
                                opNull.moveAfter(copies[copies.length - 1]);
                                warn.push(P.name + ": opacity animates inside and outside — a hidden \"(opacity)\" helper keeps it");
                            }
                            cop.expression = (cop.expression ? "// was: " + cop.expression.replace(/\n/g, " ") + "\n" : "") +
                                "value * thisComp.layer(" + jsStr(opNull.name) + ").effect(\"Precomp Opacity\")(1) / 100";
                        }
                    }
                } else {
                    var ov = keepKeys ? op.value : op.valueAtTime(t, false);
                    if (Math.abs(ov - 100) > 1e-6) for (k = 0; k < copies.length; k++) {
                        var cp = tr(copies[k]).property("ADBE Opacity");
                        try {
                            if (cp.numKeys) { for (var q = 1; q <= cp.numKeys; q++) cp.setValueAtKey(q, cp.keyValue(q) * ov / 100); }
                            else cp.setValue(cp.value * ov / 100);
                        } catch (eO) {}
                    }
                }
                // things that can't be carried over
                try { if (P.property("ADBE Effect Parade").numProperties) warn.push(P.name + ": its effects were not carried over"); } catch (e5) {}
                try { var pm = P.property("ADBE Mask Parade"), realMasks = 0; for (k = 1; k <= pm.numProperties; k++) if (pm.property(k).name !== "Largest box" && pm.property(k).name !== "Bottom box") realMasks++; if (realMasks) warn.push(P.name + ": its masks were not carried over"); } catch (e6) {}
                try { if (hasLayerStyles(P)) warn.push(P.name + ": its layer styles were not carried over"); } catch (e7) {}
                try { if (P.blendingMode !== BlendingMode.NORMAL) warn.push(P.name + ": blending mode not carried over"); } catch (e8) {}
                if (opNull) made.push(opNull);
                for (k = 0; k < copies.length; k++) { made.push(copies[k]); if (locked[k]) { try { copies[k].locked = true; } catch (eL) {} } }
                P.remove();
                n++;
                } catch (eU) {
                    // this precomp failed half way: take back what was made for it, leave the precomp as it was
                    for (k = 0; k < copies.length; k++) { try { copies[k].locked = false; copies[k].remove(); } catch (eC) {} }
                    try { if (N) N.remove(); } catch (eN) {}
                    try { if (opNull) opNull.remove(); } catch (eON) {}
                    skipped.push(P.name + " (" + eU.toString().replace(/^Error: (After Effects error: )?/, "") + ")");
                    trailPush("Unpack " + P.name, "ERROR " + eU.toString() + (eU.line ? " (line " + eU.line + ")" : ""));
                }
            }
            if (!n) stop(skipped.length ? "Nothing unpacked: " + skipped.join(" · ") : "Select precomp layers.");
            deselectAll(comp);
            for (i = 0; i < made.length; i++) try { made[i].selected = true; } catch (eS) {}
            var res = { ok: true, count: n, unit: "precomp", note: keepKeys ? "moves as before — no null (unless noted)" : "still picture of this frame, no transform keys" };
            var notes = warn.concat(skipped.length ? ["skipped: " + skipped.join(" · ")] : []);
            if (notes.length) res.msg = notes.join(" · ");
            return res;
        });
    };

    // ---------- Split Text: words / lines / letters → own layers, each exactly where it was ----------
    // Every piece is measured on a temporary copy of the text: where its line sits (any justification, any line)
    // and where the piece sits inside the line. Mixed fonts / sizes are kept (AE 24.3+ character ranges).
    function sliceDoc(st, full, a, b) {           // the document with only characters a…b-1, styles kept when possible
        var d = st.value, n = full.length;
        try {
            if (typeof d.characterRange === "function") {
                if (b < n) d.characterRange(b, n).text = "";
                if (a > 0) d.characterRange(0, a).text = "";
                if (d.text === full.substring(a, b)) return d;
            }
        } catch (e) {}
        d = st.value;
        d.text = full.substring(a, b);
        return d;
    }
    function inkRect(M, ms, doc, t, leftJust) {
        if (leftJust) { try { doc.justification = ParagraphJustification.LEFT_JUSTIFY; } catch (eJ) {} }
        ms.setValue(doc);
        var r = M.sourceRectAtTime(t, false);
        return { l: r.left, r: r.left + r.width, t: r.top, b: r.top + r.height, w: r.width };
    }
    API.splitTextUnit = "words";
    API.splitText = function (unit, centerAnchor, keepOriginal) {
        unit = unit || API.splitTextUnit || "words";
        if (centerAnchor === undefined) centerAnchor = API.splitShapesCenter;
        if (keepOriginal === undefined) keepOriginal = API.splitShapesKeep;
        return run("Split Text (" + unit + ")", function () {
            var comp = getComp(), t = comp.time, ls = byIndex(getSel(comp, 1)), made = [], skipped = [], revealMasks = 0, i, k;
            for (i = 0; i < ls.length; i++) {
                var L = ls[i];
                if (!(L instanceof TextLayer) || L.locked) continue;
                var st = L.property("ADBE Text Properties").property("ADBE Text Document");
                var doc0 = st.value, full = String(doc0.text);
                if (st.numKeys > 0 || st.expression !== "") { skipped.push(L.name + " (Source Text has keys / an expression)"); continue; }
                try { if (doc0.boxText) { skipped.push(L.name + " (paragraph box text)"); continue; } } catch (eB) {}
                // pieces: [start, end, line]
                var pieces = [], lineStart = [0], c;
                for (c = 0; c < full.length; c++) if (full.charAt(c) === "\r" || full.charAt(c) === "\n") lineStart.push(c + 1);
                var lineOf = function (pos) { var li = 0; while (li + 1 < lineStart.length && lineStart[li + 1] <= pos) li++; return li; };
                var lineEnd = function (li) { return li + 1 < lineStart.length ? lineStart[li + 1] - 1 : full.length; };
                if (unit === "lines") {
                    for (k = 0; k < lineStart.length; k++) { var ls0 = lineStart[k], le0 = lineEnd(k); if (/\S/.test(full.substring(ls0, le0))) pieces.push([ls0, le0, k]); }
                } else {
                    for (c = 0; c < full.length; c++) {
                        if (/\s/.test(full.charAt(c))) continue;
                        if (unit === "letters") { pieces.push([c, c + 1, lineOf(c)]); continue; }
                        var e = c; while (e < full.length && !/\s/.test(full.charAt(e))) e++;
                        pieces.push([c, e, lineOf(c)]); c = e - 1;
                    }
                }
                if (pieces.length < 2) { skipped.push(L.name + " (only one " + unit.replace(/s$/, "") + ")"); continue; }
                // measuring copy
                var M = L.duplicate(), ms = M.property("ADBE Text Properties").property("ADBE Text Document");
                var info = [];
                try {
                    var lineGeo = {};
                    for (k = 0; k < pieces.length; k++) {
                        var pc = pieces[k], li = pc[2], la = lineStart[li], lb = lineEnd(li);
                        if (!lineGeo[li]) {
                            var own = inkRect(M, ms, sliceDoc(st, full, la, lb), t, false);           // the line alone, its own justification
                            var lj = inkRect(M, ms, sliceDoc(st, full, la, lb), t, true);             // the line, left-justified
                            var upTo = inkRect(M, ms, sliceDoc(st, full, 0, lb), t, false);           // lines 1…li: bottom of line li
                            lineGeo[li] = { dx: own.l - lj.l, base: li ? upTo.b - own.b : 0 };       // left-just → real · baseline of the line
                        }
                        var g = lineGeo[li];
                        var pre = inkRect(M, ms, sliceDoc(st, full, la, pc[1]), t, true);              // line start … end of piece, left-justified
                        var alone = inkRect(M, ms, sliceDoc(st, full, pc[0], pc[1]), t, true);         // the piece alone, left-justified
                        var adv = pre.r - alone.r;                                                       // where the piece starts in the line
                        info.push({ x: adv + alone.l + g.dx, y: g.base });                               // its ink left / baseline in L's space
                    }
                } catch (eM) { try { M.remove(); } catch (eR0) {} skipped.push(L.name + " (couldn't measure: " + eM.message + ")"); continue; }
                try { M.remove(); } catch (eR) {}
                // the pieces
                for (k = 0; k < pieces.length; k++) {
                    var P = L.duplicate();                                   // lands right above L
                    var ps = P.property("ADBE Text Properties").property("ADBE Text Document");
                    ps.setValue(sliceDoc(st, full, pieces[k][0], pieces[k][1]));
                    var r = P.sourceRectAtTime(t, false);
                    var dx = info[k].x - r.left, dy = info[k].y;              // layer space
                    var q0 = toParent(L, t, 0, 0), q1 = toParent(L, t, dx, dy);
                    offsetPosition(P, [q1[0] - q0[0], q1[1] - q0[1]]);       // keys move along
                    var pm = P.property("ADBE Mask Parade");
                    for (var mi = pm.numProperties; mi >= 1; mi--) if (pm.property(mi).name === REVEAL_MASK) { pm.property(mi).remove(); revealMasks++; }
                    P.name = full.substring(pieces[k][0], pieces[k][1]).replace(/^\s+|\s+$/g, "").substr(0, 40) || (L.name + " " + (k + 1));
                    P.enabled = true;
                    if (centerAnchor) moveAnchor(P, 0.5, 0.5, t);
                    made.push(P);
                }
                if (keepOriginal) L.enabled = false; else L.remove();
            }
            if (!made.length) {
                if (skipped.length) stop("Nothing split: " + skipped.join(" · "));
                stop("Select text layers.");
            }
            deselectAll(comp);
            for (i = 0; i < made.length; i++) made[i].selected = true;
            var res = { ok: true, count: made.length, unit: "piece", note: "same place on screen" };
            var notes = [];
            if (revealMasks) notes.push("Reveal masks removed — select the pieces and Reveal again");
            if (skipped.length) notes.push("skipped: " + skipped.join(" · "));
            if (notes.length) res.msg = notes.join(" · ");
            return res;
        });
    };

    // ---------- Merge Text: text layers → one text layer, in reading order (lines top → bottom, then left → right) ----------
    // The first piece (top-left) is the base: its transform, keys, effects and animators stay. The first piece keeps its
    // exact place; the rest follow as ordinary text (a space where there was a gap, a new line where the baseline drops).
    // Each piece keeps its own font / size / color (AE 24.3+ character ranges); older AE: the base's style for all.
    var CHAR_KEYS = ["font", "fontSize", "applyFill", "fillColor", "applyStroke", "strokeColor", "strokeWidth", "strokeOverFill",
        "fauxBold", "fauxItalic", "allCaps", "smallCaps", "superscript", "subscript", "tracking", "baselineShift",
        "horizontalScale", "verticalScale"];
    function readChars(doc) {
        var out = [], n = String(doc.text).length, i, j;
        try { if (typeof doc.characterRange !== "function") return null; } catch (e0) { return null; }
        try {
            for (i = 0; i < n; i++) {
                var cr = doc.characterRange(i, i + 1), o = {};
                for (j = 0; j < CHAR_KEYS.length; j++) {
                    try { var v = cr[CHAR_KEYS[j]]; if (v !== undefined && v !== null) o[CHAR_KEYS[j]] = (v instanceof Array) ? v.slice(0) : v; } catch (eK) {}
                }
                out.push(o);
            }
        } catch (e1) { return null; }
        return out;
    }
    function writeChar(doc, i, o, k) {
        var cr = doc.characterRange(i, i + 1), j, key;
        for (j = 0; j < CHAR_KEYS.length; j++) {
            key = CHAR_KEYS[j];
            if (!(key in o)) continue;
            var v = o[key];
            if (key === "fontSize" || key === "strokeWidth" || key === "baselineShift") v = v * k;
            if ((key === "fillColor" && o.applyFill === false) || (key === "strokeColor" && o.applyStroke === false)) continue;
            if (key === "strokeWidth" && o.applyStroke === false) continue;
            try { cr[key] = v; } catch (eW) {}
        }
    }
    // a move on screen (comp px) → the same move in the layer's parent space
    function compDeltaToParent(L, t, d) {
        if (!L.parent) return d;
        var P = L.parent, o = compPoint(P, t, 0, 0), ax = compPoint(P, t, 1, 0), ay = compPoint(P, t, 0, 1);
        var a = ax[0] - o[0], b = ay[0] - o[0], c = ax[1] - o[1], e = ay[1] - o[1], det = a * e - b * c;
        if (Math.abs(det) < 1e-9) return d;
        return [(e * d[0] - b * d[1]) / det, (-c * d[0] + a * d[1]) / det];
    }
    function compScale(L, t) {                       // on-screen px per layer unit (parents included)
        var a = compPoint(L, t, 0, 0), b = compPoint(L, t, 0, 100);
        var d = Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])) / 100;
        return d > 1e-6 ? d : 1;
    }
    API.mergeText = function (centerAnchor, keepOriginal) {
        if (centerAnchor === undefined) centerAnchor = API.splitShapesCenter;
        if (keepOriginal === undefined) keepOriginal = API.splitShapesKeep;
        return run("Merge Text", function () {
            var comp = getComp(), t = comp.time, sel = byIndex(getSel(comp, 2)), P = [], skipped = [], i, j;
            for (i = 0; i < sel.length; i++) {
                var L = sel[i];
                if (!(L instanceof TextLayer)) { skipped.push(L.name); continue; }
                if (L.locked) stop("Unlock layers first: " + L.name);
                var st = L.property("ADBE Text Properties").property("ADBE Text Document");
                if (st.numKeys > 0 || st.expression !== "") stop("Source Text has keys / an expression: " + L.name);
                var doc = st.value;
                try { if (doc.boxText) stop("Paragraph (box) text can't be merged: " + L.name); } catch (eB) { if (eB.isUser) throw eB; }
                var txt = String(doc.text);
                if (!txt.length) continue;
                var b = compBounds(L, t), base = compPoint(L, t, 0, 0), s = compScale(L, t);
                P.push({ L: L, doc: doc, text: txt, l: b.l, r: b.r, y: base[1], s: s, em: doc.fontSize * s, chars: readChars(doc) });
            }
            if (P.length < 2) stop("Select at least 2 text layers.");
            var order = [];
            for (i = 0; i < sel.length; i++) if (sel[i] instanceof TextLayer) order.push(sel[i]);   // timeline order, top first

            // reading order: by baseline, a new line when it drops by more than ~40% of the text size; then left → right
            P.sort(function (a, b) { return a.y - b.y; });
            var lines = [], cur = null;
            for (i = 0; i < P.length; i++) {
                if (!cur || P[i].y - cur.y > 0.4 * Math.max(cur.em, P[i].em)) { cur = { y: P[i].y, em: P[i].em, items: [] }; lines.push(cur); }
                cur.items.push(P[i]);
            }
            for (i = 0; i < lines.length; i++) lines[i].items.sort(function (a, b) { return a.l - b.l; });
            var B = lines[0].items[0];

            // the text, with the style of every character
            var full = "", styles = [], useStyles = true;
            function addText(str, chars, k) {
                for (var c = 0; c < str.length; c++) {
                    full += str.charAt(c);
                    styles.push(chars && chars[c] ? { o: chars[c], k: k } : null);
                    if (!chars) useStyles = false;
                }
            }
            function addSep(ch, from) {                      // a space / line break takes the style of the character before it
                full += ch; styles.push(styles.length ? styles[styles.length - 1] : null);
            }
            var joined = "";                                 // layer name: the names in reading order, with the same spaces
            for (i = 0; i < lines.length; i++) {
                if (i) { addSep("\r"); joined += " "; }        // a new line reads as a space in the name
                var it = lines[i].items;
                for (j = 0; j < it.length; j++) {
                    if (j && it[j].l - it[j - 1].r > 0.18 * Math.max(it[j].em, it[j - 1].em)) { addSep(" "); joined += " "; }
                    addText(it[j].text, it[j].chars, it[j].s / B.s);
                    joined += it[j].L.name;
                }
            }

            // alignment the lines had: same left edge → left · same centre → centre · same right edge → right
            var just = ParagraphJustification.LEFT_JUSTIFY;
            for (i = 0; i < lines.length; i++) {
                var ln = lines[i]; ln.l = ln.items[0].l; ln.r = ln.items[ln.items.length - 1].r;
                for (j = 0; j < ln.items.length; j++) ln.r = Math.max(ln.r, ln.items[j].r);
            }
            if (lines.length > 1) {
                var tol = 0.15 * B.em, aL = true, aC = true, aR = true;
                for (i = 1; i < lines.length; i++) {
                    if (Math.abs(lines[i].l - lines[0].l) > tol) aL = false;
                    if (Math.abs((lines[i].l + lines[i].r) - (lines[0].l + lines[0].r)) / 2 > tol) aC = false;
                    if (Math.abs(lines[i].r - lines[0].r) > tol) aR = false;
                }
                if (!aL && aC) just = ParagraphJustification.CENTER_JUSTIFY;
                else if (!aL && !aC && aR) just = ParagraphJustification.RIGHT_JUSTIFY;
            }

            // the merged layer: a copy of the base piece
            var M = B.L.duplicate();
            M.moveBefore(order[0]);
            M.enabled = true;
            var ms = M.property("ADBE Text Properties").property("ADBE Text Document");
            var d = ms.value;
            d.text = full;
            try { d.justification = just; } catch (eJ2) {}
            if (lines.length > 1) {                                       // line spacing = the distance the lines really had
                var gaps = 0;
                for (i = 1; i < lines.length; i++) gaps += lines[i].y - lines[i - 1].y;
                try { d.autoLeading = false; d.leading = gaps / (lines.length - 1) / B.s; } catch (eL) {}
            }
            var styled = false;
            if (useStyles) {
                try {
                    if (typeof d.characterRange === "function") {
                        for (i = 0; i < full.length; i++) if (styles[i]) writeChar(d, i, styles[i].o, styles[i].k);
                        styled = true;
                    }
                } catch (eS) { styled = false; }
            }
            ms.setValue(d);
            // put line 1 back where it was (the baseline already matches: the copy keeps the base piece's transform)
            var e1 = full.indexOf("\r"); if (e1 < 0) e1 = full.length;
            var mb;
            if (e1 < full.length) { ms.setValue(sliceDoc(ms, full, 0, e1)); mb = compBounds(M, t); ms.setValue(d); }
            else mb = compBounds(M, t);
            var L0 = lines[0], sx;
            if (just === ParagraphJustification.CENTER_JUSTIFY) sx = (L0.l + L0.r) / 2 - (mb.l + mb.r) / 2;
            else if (just === ParagraphJustification.RIGHT_JUSTIFY) sx = L0.r - mb.r;
            else sx = L0.l - mb.l;
            if (Math.abs(sx) > 1e-6) offsetPosition(M, compDeltaToParent(M, t, [sx, 0]));

            // name = the layer names joined in reading order (A + B → AB; "A B" where the text got a space)
            M.name = (joined.length > 200 ? joined.substr(0, 200) : joined) || full.replace(/[\r\n]+/g, " ").substr(0, 60);
            var tIn = Infinity, tOut = -Infinity, otherAnim = false;
            for (i = 0; i < P.length; i++) {
                tIn = Math.min(tIn, P[i].L.inPoint); tOut = Math.max(tOut, P[i].L.outPoint);
                if (P[i] === B) continue;
                try {
                    var T = tr(P[i].L);
                    for (j = 1; j <= T.numProperties; j++) { var tp = T.property(j); if (tp.numKeys > 0 || (tp.canSetExpression && tp.expression)) otherAnim = true; }
                    if (P[i].L.property("ADBE Effect Parade").numProperties) otherAnim = true;
                    if (P[i].L.property("ADBE Text Properties").property("ADBE Text Animators").numProperties) otherAnim = true;
                } catch (eA) {}
            }
            try { M.inPoint = tIn; M.outPoint = tOut; } catch (eT) {}
            for (i = 0; i < P.length; i++) { if (keepOriginal) P[i].L.enabled = false; }
            if (!keepOriginal) for (i = P.length - 1; i >= 0; i--) P[i].L.remove();
            if (centerAnchor) moveAnchor(M, 0.5, 0.5, t);
            deselectAll(comp);
            M.selected = true;

            var notes = [];
            if (!styled && useStyles) notes.push("one style for all (this AE can't set styles per character)");
            if (!useStyles) notes.push("one style for all (needs AE 24.3+ for mixed styles)");
            if (otherAnim) notes.push("only \"" + B.L.name + "\"'s keys / effects / animators are kept");
            if (skipped.length) notes.push(skipped.length + " non-text layer" + (skipped.length === 1 ? "" : "s") + " skipped");
            var res = { ok: true, count: P.length, note: "→ 1 text layer" + (lines.length > 1 ? " · " + lines.length + " lines" : "") };
            if (notes.length) res.msg = notes.join(" · ");
            return res;
        });
    };

    API.splitShapes = function (centerAnchor, keepOriginal) {
        if (centerAnchor === undefined) centerAnchor = API.splitShapesCenter;
        if (keepOriginal === undefined) keepOriginal = API.splitShapesKeep;
        return run("Split Shapes", function () {
            var comp = getComp(), t = comp.time, ls = byIndex(getSel(comp, 1));
            var made = [], skipped = [], i, k, j;
            for (i = 0; i < ls.length; i++) {
                var L = ls[i], root = shapeRoot(L);
                if (!root || L.locked) continue;
                // one lone group at the top (e.g. Illustrator import) → split what's inside it
                var path = [], g = root, d = drawablesIn(g);
                while (d.length === 1 && g.property(d[0]).matchName === "ADBE Vector Group") {
                    path.push(d[0]);
                    g = g.property(d[0]).property("ADBE Vectors Group");
                    d = drawablesIn(g);
                }
                if (d.length < 2) { skipped.push(L.name); continue; }
                for (k = 0; k < d.length; k++) {
                    var itemName = g.property(d[k]).name;
                    var dup = L.duplicate();             // lands right above L → pieces keep the content order
                    var dg = contentsAt(dup, path);
                    for (j = dg.numProperties; j >= 1; j--) {
                        if (j !== d[k] && DRAWABLE[dg.property(j).matchName]) dg.property(j).remove(); // fills / strokes / trims stay
                    }
                    dup.name = L.name + " - " + itemName;
                    dup.enabled = true;
                    if (centerAnchor) moveAnchor(dup, 0.5, 0.5, t);
                    made.push(dup);
                }
                if (keepOriginal) L.enabled = false; else L.remove();
            }
            if (!made.length) {
                if (skipped.length) stop("Nothing to split: each shape layer has only one group / path (" + skipped.join(", ") + ").");
                stop("Select shape layers.");
            }
            deselectAll(comp);
            for (i = 0; i < made.length; i++) made[i].selected = true;
            var res = { ok: true, count: made.length };
            if (skipped.length) res.msg = skipped.length + " layer" + (skipped.length === 1 ? "" : "s") + " had nothing to split";
            return res;
        });
    };

    // =====================================================================
    // 12. Merge shapes — selected shape layers → one shape layer (one group per layer)
    // =====================================================================
    function byPath(root, path) { var p = root; for (var i = 0; i < path.length; i++) p = p.property(path[i]); return p; }
    function plainVal(v) { return (v instanceof Array) ? v.slice(0) : v; }
    function copyKeyed(sp, dp, map, fails) {
        // value / keyframes / expression from sp → dp; map() converts values (e.g. 3D → 2D)
        map = map || plainVal;
        try {
            if (sp.numKeys > 0) {
                var times = [], vals = [], k;
                for (k = 1; k <= sp.numKeys; k++) { times.push(sp.keyTime(k)); vals.push(map(sp.keyValue(k))); }
                dp.setValuesAtTimes(times, vals);
                for (k = 1; k <= sp.numKeys; k++) {
                    try {
                        var n = dp.keyInTemporalEase(k).length;
                        dp.setTemporalEaseAtKey(k, sp.keyInTemporalEase(k).slice(0, n), sp.keyOutTemporalEase(k).slice(0, n));
                    } catch (e2) {}
                    try { dp.setInterpolationTypeAtKey(k, sp.keyInInterpolationType(k), sp.keyOutInterpolationType(k)); } catch (e1) {}
                    if (sp.isSpatial && dp.isSpatial) {
                        try {
                            var m = dp.keyInSpatialTangent(k).length;
                            dp.setSpatialTangentsAtKey(k, sp.keyInSpatialTangent(k).slice(0, m), sp.keyOutSpatialTangent(k).slice(0, m));
                        } catch (e3) {}
                    }
                }
            } else if (sp.propertyValueType !== PropertyValueType.NO_VALUE) {
                dp.setValue(map(sp.value));
            }
        } catch (e) { fails.push(sp.name); }
        try { if (sp.expression) { dp.expression = sp.expression; dp.expressionEnabled = sp.expressionEnabled; } } catch (eX) {}
    }
    // recursive copy of shape contents; destination re-found by path after every add (AE invalidates references)
    function copyShapeTree(src, dstLayer, dstPath, fails) {
        var indexed = src.propertyType === PropertyType.INDEXED_GROUP;
        for (var i = 1; i <= src.numProperties; i++) {
            var sp = src.property(i), dst = byPath(dstLayer, dstPath), dp;
            if (indexed) {
                if (!dst.canAddProperty(sp.matchName)) { fails.push(sp.name); continue; }
                dp = dst.addProperty(sp.matchName);
            } else {
                dp = dst.property(sp.matchName);
                if (!dp) continue;
            }
            var childPath = dstPath.concat([dp.propertyIndex]);
            dp = byPath(dstLayer, childPath);
            if (indexed) { try { dp.name = sp.name; } catch (eN) {} }
            try { if (sp.canSetEnabled) dp.enabled = sp.enabled; } catch (eE) {}
            if (sp.propertyType === PropertyType.PROPERTY) copyKeyed(sp, dp, null, fails);
            else copyShapeTree(sp, dstLayer, childPath, fails);
        }
    }
    function to2D(v) { return [v[0], v[1]]; }
    // layer transform → group transform (same math: anchor, scale, rotation, position)
    function copyLayerTransform(L, dstLayer, trPath, fails) {
        var T = tr(L), G = function () { return byPath(dstLayer, trPath); };
        copyKeyed(T.property("ADBE Anchor Point"), G().property("ADBE Vector Anchor"), to2D, fails);
        copyKeyed(T.property("ADBE Scale"), G().property("ADBE Vector Scale"), to2D, fails);
        copyKeyed(T.property("ADBE Rotate Z"), G().property("ADBE Vector Rotation"), null, fails);
        copyKeyed(T.property("ADBE Opacity"), G().property("ADBE Vector Group Opacity"), null, fails);
        var P = T.property("ADBE Position"), gp = G().property("ADBE Vector Position");
        if (!P.dimensionsSeparated) { copyKeyed(P, gp, to2D, fails); return false; }
        // separate X / Y → one 2D position (keys at every X or Y key time; easing approximated)
        var X = T.property("ADBE Position_0"), Y = T.property("ADBE Position_1"), times = [], seen = {}, k;
        for (k = 1; k <= X.numKeys; k++) if (!seen[X.keyTime(k)]) { seen[X.keyTime(k)] = 1; times.push(X.keyTime(k)); }
        for (k = 1; k <= Y.numKeys; k++) if (!seen[Y.keyTime(k)]) { seen[Y.keyTime(k)] = 1; times.push(Y.keyTime(k)); }
        if (!times.length) { gp.setValue([X.value, Y.value]); return false; }
        times.sort(function (a, b) { return a - b; });
        var vals = [];
        for (k = 0; k < times.length; k++) vals.push([X.valueAtTime(times[k], false), Y.valueAtTime(times[k], false)]);
        gp.setValuesAtTimes(times, vals);
        return true;
    }

    API.mergeShapes = function (centerAnchor, keepOriginal) {
        if (centerAnchor === undefined) centerAnchor = API.splitShapesCenter;
        if (keepOriginal === undefined) keepOriginal = API.splitShapesKeep;
        return run("Merge Shapes", function () {
            var comp = getComp(), t = comp.time, sel = byIndex(getSel(comp, 2)), ls = [], skipped = [], i;
            for (i = 0; i < sel.length; i++) {
                if (!shapeRoot(sel[i])) { skipped.push(sel[i].name); continue; }
                if (sel[i].locked) stop("Unlock layers first: " + sel[i].name);
                if (sel[i].threeDLayer) stop("3D shape layers can't be merged (groups are 2D): " + sel[i].name);
                ls.push(sel[i]);
            }
            if (ls.length < 2) stop("Select at least 2 shape layers.");
            // Position style of the originals: all combined → combined · any separate X / Y → separate (mixed too)
            var nSep = 0;
            for (i = 0; i < ls.length; i++) { try { if (tr(ls[i]).property("ADBE Position").dimensionsSeparated) nSep++; } catch (eS) {} }

            var M = comp.layers.addShape();
            var joined = "";                                   // A + B → "AB" (top to bottom)
            for (i = 0; i < ls.length; i++) joined += ls[i].name;
            if (joined.length > 200) joined = joined.substr(0, 200);
            M.name = joined || meaningfulName(ls, ls[0].name);
            M.moveBefore(ls[0]);
            var MT = tr(M);
            MT.property("ADBE Anchor Point").setValue([0, 0, 0]);
            MT.property("ADBE Position").setValue([0, 0, 0]);   // layer space = comp space
            var fails = [], approx = false, extras = false, tIn = Infinity, tOut = -Infinity, timingDiffers = false;

            for (i = 0; i < ls.length; i++) {
                var L = ls[i], par = L.parent;
                if (par) L.parent = null;                       // keeps the look; restored below if the original is kept
                if (i > 0 && (Math.abs(L.inPoint - ls[0].inPoint) > 1e-6 || Math.abs(L.outPoint - ls[0].outPoint) > 1e-6)) timingDiffers = true;
                tIn = Math.min(tIn, L.inPoint); tOut = Math.max(tOut, L.outPoint);
                try { if (L.property("ADBE Effect Parade").numProperties || L.property("ADBE Mask Parade").numProperties || hasLayerStyles(L)) extras = true; } catch (eX) {}

                var root = byPath(M, ["ADBE Root Vectors Group"]);
                var g = root.addProperty("ADBE Vector Group");    // added in timeline order → top layer = first group
                var gPath = ["ADBE Root Vectors Group", g.propertyIndex];
                byPath(M, gPath).name = L.name;
                copyShapeTree(shapeRoot(L), M, gPath.concat(["ADBE Vectors Group"]), fails);
                if (copyLayerTransform(L, M, gPath.concat(["ADBE Vector Transform Group"]), fails)) approx = true;

                if (keepOriginal) {
                    if (par) { try { L.setParentWithJump(par); } catch (eP) { try { L.parent = par; } catch (eP2) {} } }
                    L.enabled = false;
                }
            }
            if (!keepOriginal) for (i = ls.length - 1; i >= 0; i--) ls[i].remove();

            M.startTime = 0;
            try { M.inPoint = tIn; M.outPoint = tOut; } catch (eT) {}
            if (centerAnchor) moveAnchor(M, 0.5, 0.5, t);
            if (nSep) { try { MT.property("ADBE Position").dimensionsSeparated = true; } catch (eSP) {} }
            deselectAll(comp);
            M.selected = true;

            var notes = [];
            if (nSep && nSep < ls.length) notes.push("mixed position styles → separate X / Y");
            if (fails.length) notes.push("not copied: " + fails.slice(0, 3).join(", ") + (fails.length > 3 ? "…" : "") + " (e.g. gradient colors)");
            if (approx) notes.push("separate X/Y position easing approximated");
            if (timingDiffers) notes.push("layers had different in/out points");
            if (extras) notes.push("effects / masks / layer styles are not merged");
            if (skipped.length) notes.push(skipped.length + " non-shape layer" + (skipped.length === 1 ? "" : "s") + " skipped");
            var res = { ok: true, count: ls.length, note: "→ 1 shape layer" };
            if (notes.length) res.msg = notes.join(" · ");
            return res;
        });
    };

    // =====================================================================
    // 13. Reverse stack order of the selected layers (they keep their slots)
    // =====================================================================
    API.reverseOrder = function () {
        return run("Reverse Order", function () {
            var comp = getComp(), ls = byIndex(getSel(comp, 2)), i;
            for (i = 0; i < ls.length; i++) if (ls[i].locked) stop("Locked layers can't be reordered: " + ls[i].name);
            // swap outer pairs inward; layers in between keep their places
            for (i = 0; i < Math.floor(ls.length / 2); i++) {
                var X = ls[i], Y = ls[ls.length - 1 - i];
                var a = X.index, b = Y.index;
                if (b === a + 1) { Y.moveBefore(X); continue; }
                var ref = comp.layer(b - 1);       // layer right above Y
                Y.moveBefore(X);
                X.moveAfter(ref);
            }
            return { ok: true, count: ls.length };
        });
    };

    // =====================================================================
    // 14. Expressions — loop / overshoot / wiggle on selected properties
    // =====================================================================
    var LOOP_EXPR = {
        cycle: 'loopOut(type = "cycle", numKeyframes = 0)',
        pingpong: 'loopOut(type = "pingpong", numKeyframes = 0)',
        offset: 'loopOut(type = "offset", numKeyframes = 0)',
        "continue": 'loopOut(type = "continue")'
    };
    // Overshoot, in numbers you can picture:
    //   Bounce %  — how much of the arriving speed carries on past the key (100 = goes on at the same speed and comes back).
    //               With Floor: how much speed it bounces back with, like a ball off the floor (it never goes past the key).
    //   Speed     — bounces per second (Hz)
    //   Settle    — frames until the bounce has died down (to about 1 %)
    // (old "Elastic Controller": Bounce % ≈ Amplitude × 0.63 · Speed = Frequency ÷ 100 · Settle s ≈ 84.7 ÷ Decay)
    var OS_SLIDERS = ["Overshoot Bounce %", "Overshoot Speed (Hz)", "Overshoot Settle (f)", "Overshoot Floor"];
    function overshootExpr(bounce, speed, settle, live, floor) {
        var head = live ? [
            "// MOKIT overshoot — Bounce % (of the arriving speed) · Speed (bounces / s) · Settle (frames) · Floor: bounce off the end value",
            "var B = effect(\"" + OS_SLIDERS[0] + "\")(1) / 100, f = effect(\"" + OS_SLIDERS[1] + "\")(1), settleF = effect(\"" + OS_SLIDERS[2] + "\")(1), floor = effect(\"" + OS_SLIDERS[3] + "\")(1) > 0;"
        ] : [
            "// MOKIT overshoot — Bounce " + bounce + " % of the arriving speed · " + speed + " bounces / s · settles in " + settle + " frames" + (floor ? " · Floor" : ""),
            "var B = " + (bounce / 100) + ", f = " + speed + ", settleF = " + settle + ", floor = " + (floor ? "true" : "false") + ";"
        ];
        return head.concat(OVERSHOOT_BODY).join("\n");
    }
    var OVERSHOOT_BODY = [
        "var fd = thisComp.frameDuration, T = Math.max(1, settleF) * fd, k = 4.605 / T;   // 1 % left after Settle frames",
        "f = Math.max(f, 0.01);",
        "function calc(n) {",
        "  var t = time - key(n).time;",
        "  if (t <= 0 || t > 1.5 * T) return 0;                                             // fades out, no hard cut",
        "  var v = velocityAtTime(key(n).time - fd / 10);",
        "  var s = Math.sin(f * t * 2 * Math.PI);",
        "  if (floor) s = -Math.abs(s);                                                     // bounce back off the end value",
        "  return v * (B / (2 * Math.PI * f)) * s / Math.exp(k * t);",
        "}",
        "var out = value;",
        "if (numKeys > 1) {",
        "  var n = nearestKey(time).index;",
        "  if (key(n).time > time) n--;",
        "  if (n >= 1) out = value + calc(n) + (n > 1 ? calc(n - 1) : 0);                 // a bounce still going carries over the next key",
        "}",
        "out"
    ];

    // selected properties; if none → properties with keyframes (minKeys+) on the selected layers
    function exprTargets(comp, minKeys, wantExisting) {
        var out = [], props = comp.selectedProperties, i;
        for (i = 0; i < props.length; i++) {
            var p = props[i];
            if (p.propertyType !== PropertyType.PROPERTY) continue;
            try { if (p.canSetExpression) out.push(p); } catch (e) {}
        }
        if (out.length) return { list: out, auto: false };
        var ls = comp.selectedLayers;
        for (i = 0; i < ls.length; i++) {
            if (ls[i].locked) continue;
            forEachKeyedOrExpr(ls[i], function (q) {
                if (q.matchName === "ADBE Marker") return;
                try {
                    if (!q.canSetExpression) return;
                    if (wantExisting ? (q.expression !== "") : (q.numKeys >= minKeys)) out.push(q);
                } catch (e2) {}
            });
        }
        return { list: out, auto: true };
    }
    function forEachKeyedOrExpr(g, fn) {
        for (var i = 1; i <= g.numProperties; i++) {
            var p = g.property(i);
            if (!p) continue;
            if (p.propertyType === PropertyType.PROPERTY) fn(p);
            else forEachKeyedOrExpr(p, fn);
        }
    }
    // ---- paths (shape / mask Path): loopOut / loopIn don't work there → same loop built with valueAtTime ----
    function isPathProp(p) {
        try { return p.propertyValueType === PropertyValueType.SHAPE; } catch (e) { return false; }
    }
    function pathLoopExpr(type, useIn) {
        var pp = (type === "pingpong");
        if (!useIn) return [
            "// MOKIT path loop (" + (pp ? "ping-pong" : "cycle") + ") — loopOut doesn't work on paths",
            "if (numKeys > 1 && time > key(numKeys).time) {",
            "  var t0 = key(1).time, t1 = key(numKeys).time, d = t1 - t0;",
            "  var q = Math.floor((time - t0) / d), r = (time - t0) - q * d;",
            pp ? "  valueAtTime((q % 2 === 1) ? t1 - r : t0 + r);" : "  valueAtTime(t0 + r);",
            "} else { value; }"
        ].join("\n");
        return [
            "// MOKIT path loop in (" + (pp ? "ping-pong" : "cycle") + ") — loopIn doesn't work on paths",
            "if (numKeys > 1 && time < key(1).time) {",
            "  var t0 = key(1).time, t1 = key(numKeys).time, d = t1 - t0;",
            "  var q = Math.floor((t0 - time) / d), r = (t0 - time) - q * d;",
            pp ? "  valueAtTime((q % 2 === 0) ? t0 + r : t1 - r);" : "  valueAtTime(t1 - r);",
            "} else { value; }"
        ].join("\n");
    }

    // text: an expression string, or a function(property) → string | null (null = skip that property)
    function applyExpr(label, text, minKeys, pathNote) {
        return run(label, function () {
            var comp = getComp();
            if (!minKeys) {   // wiggle etc.: only on properties the user picked
                var sp = comp.selectedProperties, has = false;
                for (var s = 0; s < sp.length; s++) if (sp[s].propertyType === PropertyType.PROPERTY) { has = true; break; }
                if (!has) stop("Select the properties to apply it to (e.g. press P for Position, then click it).");
            }
            var tg = exprTargets(comp, minKeys, false), n = 0, replaced = 0, errs = 0, paths = 0, skippedPaths = 0;
            if (!tg.list.length) stop(tg.auto ? "No keyframed properties on the selected layers. Select properties (or layers with keyframes)." : "Select properties first.");
            for (var i = 0; i < tg.list.length; i++) {
                var p = tg.list[i];
                var txt = (typeof text === "function") ? text(p) : text;
                if (txt === null) { skippedPaths++; continue; }
                if (isPathProp(p)) paths++;
                try {
                    if (p.expression !== "" && p.expression !== txt) replaced++;
                    p.expression = txt;
                    p.expressionEnabled = true;
                    n++;
                    try { if (p.expressionError) errs++; } catch (eE) {}
                } catch (e) {}
            }
            if (!n && skippedPaths) stop("This doesn't work on paths (" + skippedPaths + " skipped).");
            if (!n) stop("Couldn't add the expression to the selected properties.");
            var res = { ok: true, count: n, unit: "property", unitPl: "properties" };
            var notes = [];
            if (paths && pathNote) notes.push(paths + " path" + (paths === 1 ? "" : "s") + ": " + pathNote);
            if (skippedPaths) notes.push(skippedPaths + " path" + (skippedPaths === 1 ? "" : "s") + " skipped (not supported on paths)");
            if (tg.auto) notes.push("auto: keyframed properties");
            if (replaced) notes.push(replaced + " existing expression" + (replaced === 1 ? "" : "s") + " replaced");
            if (errs) notes.push(errs + " with expression errors");
            if (notes.length) res.note = notes.join(" · ");
            if (errs) res.msg = "check the properties marked with an error";
            return res;
        });
    }
    // type: cycle | pingpong | offset | continue · useIn: loopIn instead of loopOut
    API.loop = function (type, useIn) {
        type = LOOP_EXPR[type] ? type : "cycle";
        var txt = LOOP_EXPR[type];
        if (useIn) txt = txt.replace("loopOut", "loopIn");
        var pathType = (type === "pingpong") ? "pingpong" : "cycle";   // offset / continue can't be done on a path
        var note = (type === "offset" || type === "continue") ? "looped as cycle (" + type + " isn't possible on a path)" : "path-safe loop";
        return applyExpr((useIn ? "loopIn " : "loopOut ") + type, function (p) {
            return isPathProp(p) ? pathLoopExpr(pathType, useIn) : txt;
        }, 2, note);
    };
    API.overshootLive = true;
    API.overshoot = function (bounce, speed, settle, live, floor) {
        bounce = (bounce === undefined || bounce === null) ? 60 : bounce;
        speed = (speed === undefined || speed === null) ? 2 : speed;
        settle = (settle === undefined || settle === null) ? 45 : settle;
        if (live === undefined) live = API.overshootLive;
        if (floor === undefined) floor = API.overshootFloor;
        var label = "Overshoot " + bounce + "% / " + speed + "Hz / " + settle + "f" + (floor ? " · floor" : "");
        if (!live) return applyExpr(label, function (p) { return isPathProp(p) ? null : overshootExpr(bounce, speed, settle, false, floor); }, 1);

        return run(label + " · live", function () {
            var comp = getComp(), tg = exprTargets(comp, 1, false), items = [], layers = {}, skippedPaths = 0, replaced = 0, i, k;
            if (!tg.list.length) stop(tg.auto ? "No keyframed properties on the selected layers. Select properties (or layers with keyframes)." : "Select properties first.");
            for (i = 0; i < tg.list.length; i++) {
                var p = tg.list[i], L = layerOf(p);
                if (isPathProp(p)) { skippedPaths++; continue; }
                if (L.locked) continue;
                items.push({ idx: L.index, path: propPath(p) });
                layers[L.index] = true;
            }
            if (!items.length) stop(skippedPaths ? "Overshoot doesn't work on paths." : "Select unlocked properties.");
            // one set of sliders per layer, shared by its properties; set to the panel values
            var vals = [bounce, speed, settle, floor ? 1 : 0];
            for (var idx in layers) {
                if (!layers.hasOwnProperty(idx)) continue;
                for (k = 0; k < OS_SLIDERS.length; k++) {
                    var parade = comp.layer(Number(idx)).property("ADBE Effect Parade");
                    if (!parade.property(OS_SLIDERS[k])) { var fx = parade.addProperty(k === 3 ? "ADBE Checkbox Control" : "ADBE Slider Control"); fx.name = OS_SLIDERS[k]; }
                    var s = comp.layer(Number(idx)).property("ADBE Effect Parade").property(OS_SLIDERS[k]).property(1);
                    if (s.numKeys === 0) s.setValue(vals[k]);
                }
            }
            var txt = overshootExpr(bounce, speed, settle, true, floor);
            for (i = 0; i < items.length; i++) {
                var prop = propAt(comp.layer(items[i].idx), items[i].path);   // fresh: adding effects made old references stale
                if (prop.expression !== "" && prop.expression !== txt) replaced++;
                prop.expression = txt;
                prop.expressionEnabled = true;
            }
            var res = { ok: true, count: items.length, unit: "property", unitPl: "properties", note: "sliders on the layer — drag to tune" };
            var notes = [];
            if (tg.auto) notes.push("auto: keyframed properties");
            if (replaced) notes.push(replaced + " existing expression" + (replaced === 1 ? "" : "s") + " replaced");
            if (skippedPaths) notes.push(skippedPaths + " path" + (skippedPaths === 1 ? "" : "s") + " skipped");
            if (notes.length) res.msg = notes.join(" · ");
            return res;
        });
    };
    // fadeFrames > 0: a "Wiggle <property>" slider on the layer drives the strength,
    // keyed Amp (at the CTI) → 0 (fadeFrames later) with an ease, so the shake slows to a stop
    API.wiggleFade = true;
    API.wiggleAxes = { x: true, y: true, z: false };   // which axes shake on X / Y / Z properties
    // properties with several axes (position, scale, anchor, point controls) — not colors
    function isAxes(p) {
        try {
            var t = p.propertyValueType;
            return t === PropertyValueType.ThreeD_SPATIAL || t === PropertyValueType.ThreeD ||
                   t === PropertyValueType.TwoD_SPATIAL || t === PropertyValueType.TwoD;
        } catch (e) { return false; }
    }
    function axesLabel(ax) { return (ax.x ? "X" : "") + (ax.y ? "Y" : "") + (ax.z ? "Z" : ""); }
    // axes on a property that has them → only those shake, the others keep their value
    function wiggleExpr(freq, ampSrc, ax, hasAxes) {
        var w = "wiggle(" + freq + ", " + ampSrc + ")";
        if (!hasAxes || (ax.x && ax.y && ax.z)) return w;
        return [
            "w = " + w + ";",
            "on = [" + (ax.x ? 1 : 0) + ", " + (ax.y ? 1 : 0) + ", " + (ax.z ? 1 : 0) + "];   // X, Y, Z: 1 = shake, 0 = keep",
            "r = [];",
            "for (i = 0; i < value.length; i++) r.push(on[i] ? w[i] : value[i]);",
            "r"
        ].join("\n");
    }
    // axes: { x, y, z } or a string like "xy" / "z"
    // ---------- Typing: text appears one step at a time, as Source Text keyframes ----------
    // "도시" → ㄷ · 도 · 도ㅅ · 도시 (Jamo) or 도 · 도시 — one hold key per step, editable / movable in the timeline.
    // Cursor: its own shape layer, so the text never shifts when it blinks. It follows the end of the last line
    // (measured by a hidden "cursor ref" copy of the text). Size in px, colour, gap, Y offset, blink frames:
    // Effect Controls of the cursor layer.
    var CUR_TAG = "MOKIT cursor", REF_TAG = "MOKIT cursor ref";   // REF: hidden helper of v1.59, removed when found
    var CUR_FX = { w: "Cursor width px", h: "Cursor height px", color: "Cursor color", blink: "Cursor blink frames", gap: "Cursor gap px", dy: "Cursor Y offset px" };
    var OLD_TYPING_FX = ["Typing cursor", "Typing cursor color", "Typing cursor size X %", "Typing cursor size Y %", "Typing %", "Typing jamo", "Typing cursor size %", "Typing frames/char"];
    // cursor position: the end of the last line, looked up in a table MOKIT measured from the Source Text keys
    // (key: the last line's text). Font-size changes are followed; anything not in the table falls back to the text's box.
    function curPosExpr(table, fs0) {
        return [
            "// MOKIT cursor — sits at the end of the typed text (last line). Size / colour / gap / Y offset / blink: Effect Controls",
            "// line ends were measured from the Source Text keys — after editing key texts or the font: Alt-click Typing in MOKIT",
            "var X = " + table + ";",
            "var FS0 = " + fs0 + ", T = parent;",
            "var v = T.text.sourceText.value;",
            "var str = (typeof v === \"string\") ? v : ((v.text !== undefined) ? String(v.text) : String(v));",
            "var lines = str.split(/\\r\\n|\\r|\\n/), last = lines[lines.length - 1];",
            "var st = T.text.sourceText.style, fs = st.fontSize, lead = fs * 1.2;",
            "try { if (!st.autoLeading) lead = st.leading; } catch (e) {}",
            "var x, k = \"k\" + last;",
            "if (X.hasOwnProperty(k)) x = X[k] * fs / FS0;",
            "else { var r = T.sourceRectAtTime(time, false); x = r.left + r.width; }",
            "var W = effect(\"" + CUR_FX.w + "\")(1), H = effect(\"" + CUR_FX.h + "\")(1);",
            "x += effect(\"" + CUR_FX.gap + "\")(1) + W / 2;",
            "var y = (lines.length - 1) * lead + effect(\"" + CUR_FX.dy + "\")(1) - H / 2;",
            "(value.length > 2) ? [x, y, value[2]] : [x, y]"
        ].join("\n");
    }
    var CUR_OPA_EXPR = [
        "// MOKIT cursor blink — solid while typing, then on / off every \"" + CUR_FX.blink + "\" frames",
        "var S = parent.text.sourceText, n = S.numKeys;",
        "var bf = Math.max(1, Math.round(effect(\"" + CUR_FX.blink + "\")(1)));",
        "var typing = n > 1 && time >= S.key(1).time && time < S.key(n).time;",
        "var ref = (n > 0 && time >= S.key(n).time) ? S.key(n).time : inPoint;",
        "var f = Math.floor((time - ref) / thisComp.frameDuration + 1e-6);",
        "(typing || Math.floor(Math.max(0, f) / bf) % 2 === 0) ? value : 0"
    ].join("\n");
    function jsStr(t) {   // string literal, non-ASCII as \\uXXXX (safe in any expression engine / file encoding)
        var o = "\"";
        for (var i = 0; i < t.length; i++) {
            var c = t.charCodeAt(i), ch = t.charAt(i);
            if (ch === "\"" || ch === "\\") o += "\\" + ch;
            else if (c < 32 || c > 126) { var h = c.toString(16); while (h.length < 4) h = "0" + h; o += "\\u" + h; }
            else o += ch;
        }
        return o + "\"";
    }
    function lastLine(t) { var ls = String(t).split(/\r\n|\r|\n/); return ls[ls.length - 1]; }
    // put txt into the (temporary) text layer and return where its box ends on the right (layer space)
    function textEndX(layer, prop, txt, t) {
        var d = prop.value;
        d.text = String(txt);
        prop.setValue(d);
        var r = layer.sourceRectAtTime(t, false);
        return r.left + r.width;
    }
    // measure where each key's last line ends, on a temporary copy of the text layer.
    // On any trouble the table stays empty and the cursor falls back to the text's box (still works for one line).
    function measureLineEnds(comp, L) {
        var res = { table: "{}", fs0: 100, n: 0, err: "" }, tmp = null, k;
        try {
            var st = L.property("ADBE Text Properties").property("ADBE Text Document"), want = {}, list = [], meas = [];
            // while a Korean letter is being put together (ㅇ → 이 → 인) the cursor waits at the end of the finished
            // letter (인): each key is measured as the final text cut to the same length
            var fin = st.numKeys ? String(st.keyValue(st.numKeys).text) : "";
            for (k = 1; k <= st.numKeys; k++) {
                var sk = String(st.keyValue(k).text), ll = lastLine(sk), m = sk, n1 = sk.length;
                if (n1 > 0 && n1 <= fin.length && sk.substring(0, n1 - 1) === fin.substring(0, n1 - 1)) {
                    var lc = sk.charCodeAt(n1 - 1);
                    if ((lc >= 0x3131 && lc <= 0x318E) || (lc >= 0xAC00 && lc <= 0xD7A3)) m = fin.substring(0, n1);
                }
                if (!want["k" + ll]) { want["k" + ll] = 1; list.push(ll); meas.push(lastLine(m)); }
            }
            if (!st.numKeys) { list.push(lastLine(st.value.text)); meas.push(list[0]); }
            var t = L.inPoint;
            tmp = L.duplicate();
            var ts = tmp.property("ADBE Text Properties").property("ADBE Text Document");
            ts.expression = "";
            while (ts.numKeys > 0) ts.removeKey(1);
            try { res.fs0 = ts.value.fontSize; } catch (eF) {}
            textEndX(tmp, ts, "|", t);
            var barW = tmp.sourceRectAtTime(t, false).width, out = [];
            for (k = 0; k < list.length; k++) {
                var u = String(meas[k]), x = 0;
                if (u === "") x = 0;
                else if (/\s$/.test(u)) x = textEndX(tmp, ts, u + "|", t) - barW;   // trailing space: the box ignores it, a "|" doesn't
                else x = textEndX(tmp, ts, u, t);
                out.push(jsStr("k" + String(list[k])) + ": " + Math.round(x * 100) / 100);
            }
            res.table = "{" + out.join(", ") + "}";
            res.n = list.length;
        } catch (e) { res.err = e.toString() + (e.line ? " (line " + e.line + ")" : ""); }
        try { if (tmp) tmp.remove(); } catch (eR) {}
        return res;
    }

    // the texts shown while typing, one per step: "도시" → ["ㄷ", "도", "도ㅅ", "도시"]
    var CHO_J = [0x3131, 0x3132, 0x3134, 0x3137, 0x3138, 0x3139, 0x3141, 0x3142, 0x3143, 0x3145, 0x3146, 0x3147, 0x3148, 0x3149, 0x314A, 0x314B, 0x314C, 0x314D, 0x314E];
    var VF_J = { 9: 8, 10: 8, 11: 8, 14: 13, 15: 13, 16: 13, 19: 18 };                          // ㅘㅙㅚ←ㅗ ㅝㅞㅟ←ㅜ ㅢ←ㅡ
    var TF_J = { 3: 1, 5: 4, 6: 4, 9: 8, 10: 8, 11: 8, 12: 8, 13: 8, 14: 8, 15: 8, 18: 17 };    // ㄳ←ㄱ ㄵㄶ←ㄴ ㄺ…ㅀ←ㄹ ㅄ←ㅂ
    function typingFrames(str, jamo) {
        var out = [], pre = "", i;
        for (i = 0; i < str.length; i++) {
            var ch = str.charAt(i), c = ch.charCodeAt(0) - 0xAC00, st;
            if (!jamo || c < 0 || c > 11171) st = [ch];
            else {
                var l = Math.floor(c / 588), v = Math.floor((c % 588) / 28), t = c % 28;
                var syl = function (vv, tt) { return String.fromCharCode(0xAC00 + l * 588 + vv * 28 + tt); };
                st = [String.fromCharCode(CHO_J[l])];
                if (VF_J[v] !== undefined) st.push(syl(VF_J[v], 0));
                st.push(syl(v, 0));
                if (t) { if (TF_J[t] !== undefined) st.push(syl(v, TF_J[t])); st.push(syl(v, t)); }
            }
            if (ch === " " || ch === "\t" || ch === "\u3000") { pre += ch; continue; }   // spaces: no key of their own (they come with the next letter)
            for (var j = 0; j < st.length; j++) out.push(pre + st[j]);
            pre += ch;
        }
        if (!out.length) out.push(str);
        else out[out.length - 1] = str;                                                  // last key = the whole text (trailing spaces ride along)
        return out;
    }
    function addFx(L, name, matchName, val) {
        var fx = L.property("ADBE Effect Parade");
        if (fx.property(name)) return;
        var a = fx.addProperty(matchName); a.name = name;
        L.property("ADBE Effect Parade").property(name).property(1).setValue(val);   // fresh lookup: adding makes refs stale
    }
    function neutralTransform(L) {   // layer space = parent's layer space
        var T = tr(L), names = ["ADBE Anchor Point", "ADBE Position", "ADBE Scale", "ADBE Rotate Z", "ADBE Rotate X", "ADBE Rotate Y", "ADBE Orientation"];
        try { if (T.property("ADBE Position").dimensionsSeparated) T.property("ADBE Position").dimensionsSeparated = false; } catch (eS) {}
        for (var i = 0; i < names.length; i++) {
            var p = T.property(names[i]); if (!p) continue;
            try {
                while (p.numKeys > 0) p.removeKey(1);
                if (p.canSetExpression) p.expression = "";
                var v = p.value, z = [];
                if (v instanceof Array) { for (var k = 0; k < v.length; k++) z.push(names[i] === "ADBE Scale" ? 100 : 0); p.setValue(z); }
                else p.setValue(0);
            } catch (eP) {}
        }
    }
    function findTagged(comp, tag, parentLayer) {
        for (var i = 1; i <= comp.numLayers; i++) {
            var x = comp.layer(i);
            try { if (x.comment === tag && x.parent && x.parent.index === parentLayer.index) return x; } catch (e) {}
        }
        return null;
    }
    var measureErr = "";   // last line-end measuring problem (cursor then follows the text box)
    // the cursor shape layer, parented to the text; returns true when it was created now
    function ensureCursor(comp, L, doc) {
        var made = false, ref = findTagged(comp, REF_TAG, L), cur = findTagged(comp, CUR_TAG, L);
        if (!cur && ref) cur = findTagged(comp, CUR_TAG, ref);
        if (cur && cur.parent && ref && cur.parent.index === ref.index) { cur.parent = L; neutralTransform(cur); }  // v1.59 → no helper
        if (ref) { try { ref.locked = false; ref.remove(); } catch (eX) {} }
        if (!cur) {
            cur = comp.layers.addShape();
            cur.name = L.name + " cursor";
            cur.comment = CUR_TAG;
            var g = cur.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
            g.name = "Cursor";
            var gc = g.property("ADBE Vectors Group");
            gc.addProperty("ADBE Vector Shape - Rect");
            gc.addProperty("ADBE Vector Graphic - Fill");
            try { if (L.threeDLayer) cur.threeDLayer = true; } catch (e3) {}
            cur.parent = L;
            neutralTransform(cur);
            cur.moveBefore(L);
            var fs = 100, col = [1, 1, 1];
            try { fs = doc.fontSize; } catch (eF) {}
            try { if (doc.applyFill) col = doc.fillColor; } catch (eC) {}
            addFx(cur, CUR_FX.w, "ADBE Slider Control", Math.max(2, Math.round(fs * 0.07)));
            addFx(cur, CUR_FX.h, "ADBE Slider Control", Math.round(fs * 0.9));
            addFx(cur, CUR_FX.color, "ADBE Color Control", [col[0], col[1], col[2], 1]);
            addFx(cur, CUR_FX.blink, "ADBE Slider Control", 15);
            addFx(cur, CUR_FX.gap, "ADBE Slider Control", Math.round(fs * 0.08));
            addFx(cur, CUR_FX.dy, "ADBE Slider Control", Math.round(fs * 0.12));
            made = true;
        }
        var grp = cur.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group");
        for (var k = 1; k <= grp.numProperties; k++) {
            var it = grp.property(k);
            if (it.matchName === "ADBE Vector Shape - Rect") it.property("ADBE Vector Rect Size").expression = "[effect(\"" + CUR_FX.w + "\")(1), effect(\"" + CUR_FX.h + "\")(1)]";
            if (it.matchName === "ADBE Vector Graphic - Fill") it.property("ADBE Vector Fill Color").expression = "effect(\"" + CUR_FX.color + "\")(1)";
        }
        var m = measureLineEnds(comp, L);
        if (m.err) { measureErr = m.err; trailPush("cursor measure", "fallback: " + m.err); }
        tr(cur).property("ADBE Position").expression = curPosExpr(m.table, m.fs0);
        tr(cur).property("ADBE Opacity").expression = CUR_OPA_EXPR;
        try { cur.inPoint = L.inPoint; cur.outPoint = L.outPoint; } catch (eT) {}
        return made;
    }
    // frames: frames per step · jamo: build Korean letter by letter · cursorOnly: keep the keys, just re-measure the cursor
    API.typing = function (frames, jamo, cursorOnly) {
        frames = clamp((frames === undefined || frames === null || isNaN(frames)) ? 2 : frames, 0.1, 1000);
        measureErr = "";
        if (cursorOnly) return run("Typing cursor update", function () {
            var comp = getComp(), ls = getSel(comp, 1), n = 0, i;
            for (i = 0; i < ls.length; i++) {
                var L = ls[i];
                if (!(L instanceof TextLayer) || L.comment === REF_TAG) {
                    if (L.comment === CUR_TAG && L.parent instanceof TextLayer) L = L.parent; else continue;   // cursor selected → its text
                }
                var st = L.property("ADBE Text Properties").property("ADBE Text Document");
                ensureCursor(comp, L, st.numKeys ? st.keyValue(st.numKeys) : st.value);
                n++;
            }
            if (!n) stop("Select the typed text layers (or their cursors).");
            return { ok: true, count: n, unit: "cursor", note: "line ends re-measured from the Source Text keys · keys untouched",
                     msg: measureErr ? "couldn't measure line ends — cursor follows the text box" : undefined };
        });
        return run("Typing " + frames + "f/step" + (jamo ? " · jamo" : ""), function () {
            var comp = getComp(), ls = byIndex(getSel(comp, 1)), fd = comp.frameDuration, n = 0, skipped = 0, replaced = 0, cursors = 0, i, k;
            var f0 = Infinity, f1 = -Infinity, nKeys = 0, Ls = [], trimmed = 0;
            for (i = 0; i < ls.length; i++) {
                var L0 = ls[i];
                if (!(L0 instanceof TextLayer) || L0.locked) { skipped++; continue; }
                if (L0.comment === REF_TAG) continue;                      // never type the hidden ref
                Ls.push(L0);
            }
            for (i = 0; i < Ls.length; i++) {
                var L = Ls[i];
                // first key at the timeline bar when it's on the layer, else where the layer begins
                var t = comp.time;
                if (t < L.inPoint - 1e-6 || t >= L.outPoint) t = L.inPoint;
                t = Math.round(t / fd) * fd;
                var st = L.property("ADBE Text Properties").property("ADBE Text Document");
                // the full text: the last key when it's already keyed (typing again), else the current text
                var doc = st.numKeys ? st.keyValue(st.numKeys) : st.value;
                var full = doc.text;
                if (!full) { skipped++; continue; }
                var steps = typingFrames(full, jamo);
                if (st.numKeys) replaced++;
                st.expression = "";                                         // the old in-text cursor (v1.57–1.58)
                while (st.numKeys > 0) st.removeKey(st.numKeys);
                // no empty key → before the first key the first letter would show: start the layer where the typing starts
                if (t > L.inPoint + fd / 2) { try { L.inPoint = t; trimmed++; } catch (eIn) {} }
                for (k = 0; k < steps.length; k++) {                     // first letter right at the start — no empty key
                    var dk = st.value;
                    dk.text = steps[k];
                    st.setValueAtTime(t + Math.round(k * frames) * fd, dk);
                }
                nKeys += steps.length;
                for (k = 0; k < OLD_TYPING_FX.length; k++) {
                    try { var o = L.property("ADBE Effect Parade").property(OLD_TYPING_FX[k]); if (o) o.remove(); } catch (eO) {}
                }
                if (ensureCursor(comp, L, doc)) cursors++;
                f0 = Math.min(f0, Math.round(t / fd)); f1 = Math.max(f1, Math.round(t / fd + Math.round((steps.length - 1) * frames)));
                n++;
            }
            if (!n) stop("Select text layers (with some text).");
            deselectAll(comp);
            for (i = 0; i < Ls.length; i++) try { Ls[i].selected = true; } catch (eSel) {}
            var res = { ok: true, count: n, unit: "text layer", unitPl: "text layers",
                        note: nKeys + " Source Text keys · frame " + f0 + " → " + f1 + " · cursor: \"… cursor\" layer › Effect Controls" };
            var notes = [];
            if (cursors) notes.push(cursors + " cursor layer" + (cursors === 1 ? "" : "s") + " added");
            if (trimmed) notes.push(trimmed + " layer" + (trimmed === 1 ? "" : "s") + " now start where the typing starts");
            if (measureErr) notes.push("couldn't measure line ends — cursor follows the text box");
            if (replaced) notes.push(replaced + " re-typed");
            if (skipped) notes.push(skipped + " non-text / locked / empty skipped");
            if (notes.length) res.msg = notes.join(" · ");
            return res;
        });
    };

    API.wiggle = function (freq, amp, fadeFrames, axes) {
        freq = (freq === undefined || freq === null) ? 2 : freq;
        amp = (amp === undefined || amp === null) ? 30 : amp;
        var ax = API.wiggleAxes;
        if (typeof axes === "string") ax = { x: axes.indexOf("x") >= 0, y: axes.indexOf("y") >= 0, z: axes.indexOf("z") >= 0 };
        else if (axes) ax = axes;
        if (fadeFrames === undefined || fadeFrames === null) fadeFrames = API.wiggleFade ? 30 : 0;
        if (!ax.x && !ax.y && !ax.z) return run("Wiggle", function () { stop("Turn on at least one axis (X / Y / Z)."); });
        var axTxt = " · " + axesLabel(ax);
        // one path for Fade ON and OFF (same lookups, same checks) — only the slider differs
        return run("Wiggle " + freq + " / " + amp + axTxt + (fadeFrames ? " · fade " + fadeFrames + "f" : ""), function () {
            var comp = getComp(), sp = comp.selectedProperties, has = false, i;
            for (i = 0; i < sp.length; i++) if (sp[i].propertyType === PropertyType.PROPERTY) { has = true; break; }
            if (!has) stop("Select the properties to apply it to (e.g. press P for Position, then click it).");
            var tg = exprTargets(comp, 0, false), items = [], skippedPaths = 0, replaced = 0, errs = 0, failed = 0, done = 0;
            for (i = 0; i < tg.list.length; i++) {
                var p = tg.list[i], L = layerOf(p);
                if (isPathProp(p)) { skippedPaths++; continue; }
                if (L.locked) continue;
                items.push({ idx: L.index, path: propPath(p), name: String(p.name).replace(/["\\]/g, ""), axes: isAxes(p) });
            }
            if (!items.length) stop(skippedPaths ? "Wiggle doesn't work on paths." : "Select unlocked properties.");

            var fd = comp.frameDuration, t0 = Math.round(comp.time / fd) * fd, t1 = t0 + fadeFrames * fd;
            for (i = 0; i < items.length; i++) {
                var it = items[i], ampSrc = String(amp), head = "// MOKIT wiggle";
                if (fadeFrames) {
                    var fxName = "Wiggle " + it.name;
                    var parade = comp.layer(it.idx).property("ADBE Effect Parade");
                    if (!parade.property(fxName)) {
                        var added = parade.addProperty("ADBE Slider Control");
                        added.name = fxName;
                    }
                    // adding an effect makes older references stale → look everything up again
                    var sl = comp.layer(it.idx).property("ADBE Effect Parade").property(fxName).property(1);
                    while (sl.numKeys > 0) sl.removeKey(1);
                    sl.setValueAtTime(t0, amp);
                    sl.setValueAtTime(t1, 0);
                    try {
                        sl.setTemporalEaseAtKey(1, [new KeyframeEase(0, 33.33)], [new KeyframeEase(0, 40)]);
                        sl.setTemporalEaseAtKey(2, [new KeyframeEase(0, 85)], [new KeyframeEase(0, 33.33)]);   // long, soft landing
                    } catch (eE) {}
                    ampSrc = "effect(\"" + fxName + "\")(1)";
                    head += " — strength follows the \"" + fxName + "\" slider (its keys fade the shake out)";
                }
                if (it.axes) head += " · axes " + axesLabel(ax);
                try {
                    var prop = propAt(comp.layer(it.idx), it.path);
                    if (prop.expression !== "") replaced++;
                    prop.expression = head + "\n" + wiggleExpr(freq, ampSrc, ax, it.axes);
                    prop.expressionEnabled = true;
                    done++;
                    try { if (prop.expressionError) errs++; } catch (eX) {}
                } catch (eSet) { failed++; }
            }
            if (!done) stop("Couldn't add the wiggle to the selected properties.");
            var res = { ok: true, count: done, unit: "property", unitPl: "properties",
                        note: fadeFrames ? "fades to 0 over " + fadeFrames + "f from the timeline bar" : "no fade" };
            var notes = [];
            if (replaced) notes.push(replaced + " existing expression" + (replaced === 1 ? "" : "s") + " replaced");
            if (skippedPaths) notes.push(skippedPaths + " path" + (skippedPaths === 1 ? "" : "s") + " skipped");
            if (failed) notes.push(failed + " couldn't be set");
            if (errs) notes.push(errs + " with expression errors");
            if (notes.length) res.msg = notes.join(" · ");
            return res;
        });
    };

    // mode: "toggle" | "clear"
    API.exprTool = function (mode) {
        return run(mode === "clear" ? "Clear expressions" : "Expressions on / off", function () {
            var comp = getComp(), tg = exprTargets(comp, 0, true), list = [], i, anyOn = false;
            for (i = 0; i < tg.list.length; i++) { try { if (tg.list[i].expression !== "") list.push(tg.list[i]); } catch (e) {} }
            if (!list.length) stop("No expressions on the selected properties / layers.");
            for (i = 0; i < list.length; i++) if (list[i].expressionEnabled) { anyOn = true; break; }
            for (i = 0; i < list.length; i++) {
                try {
                    if (mode === "clear") list[i].expression = "";
                    else list[i].expressionEnabled = !anyOn;
                } catch (e2) {}
            }
            var res = { ok: true, count: list.length, unit: "property", unitPl: "properties" };
            if (mode !== "clear") res.note = anyOn ? "turned OFF" : "turned ON";
            return res;
        });
    };

    // =====================================================================
    // 15. Trace — image → vector shape layer via Illustrator Image Trace (full color, original colors)
    // =====================================================================
    var TRACE_DETAIL = {           // Exact: path / corner fidelity (0–100), noise (px) — smaller noise = finer
        low:  { path: 50, corner: 50, noise: 25 },
        mid:  { path: 80, corner: 75, noise: 8 },
        high: { path: 95, corner: 90, noise: 2 }
    };
    var CLEAN_DETAIL = {           // Clean: smooth paths, noise & speck size relative to the image size
        low:  { path: 15, corner: 55, noiseFrac: 0.03,  speckFrac: 0.002 },
        mid:  { path: 30, corner: 65, noiseFrac: 0.015, speckFrac: 0.0006 },
        high: { path: 50, corner: 75, noiseFrac: 0.008, speckFrac: 0.0002 }
    };
    var TRACE_COLORS = [4, 8, 16];
    // all Illustrator Image Trace settings for one run
    function traceSettings(mode, detail, colors, removeWhite, W, H) {
        if (mode === "clean") {
            var c = CLEAN_DETAIL[detail] || CLEAN_DETAIL.mid, md = Math.min(W, H);
            return {
                clean: true, path: c.path, corner: c.corner,
                noise: Math.max(4, Math.min(100, Math.round(md * c.noiseFrac))),
                colors: colors, minArea: W * H * c.speckFrac, removeWhite: removeWhite
            };
        }
        var e = TRACE_DETAIL[detail] || TRACE_DETAIL.mid;
        return { clean: false, path: e.path, corner: e.corner, noise: e.noise, removeWhite: removeWhite };
    }
    var STILL_EXT = /\.(png|jpe?g|tiff?|gif|bmp|psd|webp)$/i;
    function jsStr(s) { return '"' + String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"'; }

    function illustratorTraceScript(srcFile, outFile, W, H, d) {
        var colorLines = d.clean ? [
            // Clean: a few colors picked from the image, straight lines / smooth curves, specks removed
            "    try { o.tracingColorTypeValue = TracingColorType.TRACINGLIMITEDCOLOR; } catch (e) {}",
            "    try { o.tracingColors = " + d.colors + "; } catch (e) {}",
            "    try { o.snapCurveToLines = true; } catch (e) {}"
        ] : [
            // Exact: every color as in the image
            "    try { o.tracingColorTypeValue = TracingColorType.TRACINGFULLCOLOR; } catch (e) {}",
            "    try { o.colorFidelity = 100; } catch (e) {}",
            "    try { o.snapCurveToLines = false; } catch (e) {}"
        ];
        var speckLines = d.clean ? [
            "    var minA = " + d.minArea + ";",
            "    function sweep(c) {",
            "      for (var i = c.pageItems.length - 1; i >= 0; i--) {",
            "        var p = c.pageItems[i], a = 0;",
            "        if (p.typename === 'GroupItem') { sweep(p); if (p.pageItems.length === 0) p.remove(); continue; }",
            "        if (p.typename === 'PathItem') a = Math.abs(p.area);",
            "        else if (p.typename === 'CompoundPathItem') { for (var j = 0; j < p.pathItems.length; j++) a += p.pathItems[j].area; a = Math.abs(a); }",
            "        else continue;",
            "        if (a < minA) p.remove();",
            "      }",
            "    }",
            "    if (g) sweep(g);"
        ] : [];
        return [
            "(function () {",
            "  var oldUI = app.userInteractionLevel;",
            "  app.userInteractionLevel = UserInteractionLevel.DONTDISPLAYALERTS;",
            "  var doc = null;",
            "  try {",
            "    var W = " + W + ", H = " + H + ";",
            "    doc = app.documents.add(DocumentColorSpace.RGB, W, H);",
            "    var ab = doc.artboards[0].artboardRect;",
            "    var it = doc.placedItems.add();",
            "    it.file = new File(" + jsStr(srcFile.absoluteURI) + ");",
            "    it.width = W; it.height = H;",
            "    it.position = [ab[0], ab[1]];",
            "    var pi = it.trace();",
            "    var o = pi.tracing.tracingOptions;",
            "    try { o.tracingMode = TracingModeType.TRACINGMODECOLOR; } catch (e) {}"
        ].concat(colorLines, [
            "    try { o.pathFidelity = " + d.path + "; } catch (e) {}",
            "    try { o.cornerFidelity = " + d.corner + "; } catch (e) {}",
            "    try { o.noiseFidelity = " + d.noise + "; } catch (e) {}",
            "    try { o.tracingMethod = TracingMethodType.TRACINGMETHODOVERLAPPING; } catch (e) {}",
            "    try { o.fills = true; o.strokes = false; } catch (e) {}",
            "    try { o.ignoreWhite = " + (d.removeWhite ? "true" : "false") + "; } catch (e) {}",
            "    app.redraw();",
            "    var g = pi.tracing.expandTracing();"
        ], speckLines, [
            "    var so = new IllustratorSaveOptions();",
            "    try { so.pdfCompatible = true; } catch (e) {}",
            "    doc.saveAs(new File(" + jsStr(outFile.absoluteURI) + "), so);",
            "    doc.close(SaveOptions.DONOTSAVECHANGES);",
            "    app.userInteractionLevel = oldUI;",
            "    return 'OK';",
            "  } catch (err) {",
            "    try { if (doc) doc.close(SaveOptions.DONOTSAVECHANGES); } catch (e2) {}",
            "    app.userInteractionLevel = oldUI;",
            "    return 'ERR: ' + err;",
            "  }",
            "})();"
        ]).join("\n");
    }

    function runInIllustrator(body, timeoutSec) {
        if (typeof BridgeTalk === "undefined") stop("This After Effects can't talk to other Adobe apps (BridgeTalk missing).");
        if (!BridgeTalk.getSpecifier("illustrator")) stop("Illustrator isn't installed on this computer.");
        if (!BridgeTalk.isRunning("illustrator")) {
            BridgeTalk.launch("illustrator");
            var waited = 0;
            while (!BridgeTalk.isRunning("illustrator") && waited < 90) { $.sleep(1000); waited++; }
            $.sleep(3000); // let it finish starting
        }
        var result = null, errMsg = null;
        var bt = new BridgeTalk();
        bt.target = "illustrator";
        bt.body = body;
        bt.onResult = function (r) { result = r.body; };
        bt.onError = function (e) { errMsg = e.body; };
        bt.send(timeoutSec);
        if (errMsg) stop("Illustrator error: " + errMsg);
        if (result === null) stop("Illustrator didn't answer in time. Big images take longer — try Detail: Low, or try again.");
        if (String(result).indexOf("ERR") === 0) stop("Illustrator: " + result);
        return result;
    }

    // what can be traced, and how: still (file as is) · render (current frame → PNG) · vector (AI/EPS/PDF) · no
    function traceKind(L) {
        if (isCamOrLight(L)) return { kind: "no", why: "camera / light" };
        if (isText(L)) return { kind: "no", why: "text is already vector" };
        if (shapeRoot(L)) return { kind: "no", why: "shape is already vector" };
        var item = L.source;
        if (!item) return { kind: "no", why: "no source" };
        if (item instanceof CompItem) return { kind: "render" };
        if (!(item instanceof FootageItem)) return { kind: "no", why: "unsupported" };
        var ms = item.mainSource, f = null;
        if (ms instanceof SolidSource) return { kind: "no", why: "solid / adjustment layer" };
        try { f = ms.file; } catch (e) { f = null; }
        if (!f) return { kind: "no", why: "no file" };
        if (!f.exists) return { kind: "no", why: "file missing: " + decodeURI(f.name) };
        if (/\.(ai|eps|pdf|svg)$/i.test(f.name)) return { kind: "vector" };
        var psdLayer = /\.psd$/i.test(f.name) && item.name.indexOf("/") !== -1;
        if (ms.isStill && STILL_EXT.test(f.name) && !psdLayer) return { kind: "still", file: f };
        if (item.hasVideo) return { kind: "render" };        // video, image sequence, PSD layer
        return { kind: "no", why: "audio only" };
    }
    // render one frame of a source (comp / video / PSD layer) to PNG, with alpha
    function renderFramePng(item, srcTime, outDir, stamp) {
        var fps = item.frameRate || 30, dur = Math.max(item.duration || 0, 2 / fps);
        var tmp = app.project.items.addComp("MOKIT trace frame", item.width, item.height, item.pixelAspect || 1, dur, fps);
        var png = new File(outDir.fsName + "/frame_" + stamp + ".png");
        try {
            tmp.layers.add(item);
            var tt = Math.max(0, Math.min(srcTime, dur - 1 / fps));
            tmp.saveFrameToPng(tt, png);
            var waited = 0, last = -1;
            while (waited < 60000) {                  // newer AE writes the PNG in the background
                if (png.exists && png.length > 0 && png.length === last) break;
                last = png.exists ? png.length : -1;
                $.sleep(250); waited += 250;
            }
        } catch (e) {}
        try { tmp.remove(); } catch (e2) {}
        return (png.exists && png.length > 0) ? png : null;
    }
    // AI / EPS / PDF layer → shape layer (AE's own command); the vector layer is switched off
    function vectorToShape(comp, L) {
        deselectAll(comp);
        L.selected = true;
        comp.openInViewer();
        var before = comp.numLayers;
        try { app.executeCommand(findCmd(["Create Shapes from Vector Layer", "벡터 레이어에서 모양 만들기"], 3973)); } catch (e) { return null; }
        if (comp.numLayers <= before) return null;
        for (var k = 1; k <= comp.numLayers; k++) {
            var c = comp.layer(k);
            if (c.index !== L.index && shapeRoot(c) && c.selected) return c;
        }
        return (L.index > 1 && shapeRoot(comp.layer(L.index - 1))) ? comp.layer(L.index - 1) : null;
    }

    API.traceDetail = "mid";
    API.traceRemoveWhite = false;
    API.traceMode = "exact";
    API.traceColors = 8;
    // mode: "exact" (as close as possible) | "clean" (few colors, smooth shapes, no specks)
    API.trace = function (detail, removeWhite, mode, colors) {
        detail = TRACE_DETAIL[detail] ? detail : API.traceDetail;
        if (removeWhite === undefined) removeWhite = API.traceRemoveWhite;
        mode = (mode === "clean" || mode === "exact") ? mode : API.traceMode;
        colors = Math.max(2, Math.min(30, Math.round(colors || API.traceColors)));
        return run("Trace", function () {
            var comp = getComp(), t = comp.time, ls = byIndex(getSel(comp, 1)), made = [], skipped = [], i;
            var outDir = new Folder(Folder.myDocuments.fsName + "/MOKIT Traces");
            if (!outDir.exists) outDir.create();

            for (i = 0; i < ls.length; i++) {
                var L = ls[i], item = L.source;
                var how = traceKind(L);
                if (how.kind === "no") { skipped.push(L.name + " (" + how.why + ")"); continue; }
                if (how.kind === "vector") {                       // AI / EPS / PDF: already vector
                    var Sv = vectorToShape(comp, L);
                    if (!Sv) { skipped.push(L.name + " (couldn't convert)"); continue; }
                    Sv.name = L.name + " Vector";
                    made.push(Sv);
                    continue;
                }

                var stamp = new Date().getTime();
                var f = how.file;
                if (how.kind === "render") {                       // precomp / video / PSD layer → current frame as PNG
                    f = renderFramePng(item, (t - L.startTime) * 100 / L.stretch, outDir, stamp);
                    if (!f) { skipped.push(L.name + " (couldn't render the frame — export it as PNG)"); continue; }
                }
                var base = decodeURI(f.name).replace(/\.[^.]+$/, "").replace(/[\\\/:*?"<>|]/g, "_");
                var out = new File(outDir.fsName + "/" + base + "_trace_" + stamp + ".ai");
                runInIllustrator(illustratorTraceScript(f, out, item.width, item.height,
                    traceSettings(mode, detail, colors, removeWhite, item.width, item.height)), 600);
                if (!out.exists) stop("Illustrator finished but no file was saved.");

                // bring the traced artwork in and line it up with the image layer
                var io = new ImportOptions(out);
                try { if (io.canImportAs(ImportAsType.FOOTAGE)) io.importAs = ImportAsType.FOOTAGE; } catch (eI) {}
                var ai = app.project.importFile(io);
                var V = comp.layers.add(ai);
                V.moveBefore(L);
                if (L.threeDLayer) V.threeDLayer = true;
                var sep = tr(L).property("ADBE Position").dimensionsSeparated;
                if (sep) tr(V).property("ADBE Position").dimensionsSeparated = true;
                var list = transformList(L.threeDLayer, sep);
                for (var k = 0; k < list.length; k++) {
                    try { applySnap(tr(V).property(list[k]), snapProp(tr(L).property(list[k]))); } catch (eT) {}
                }
                // AI artboard = image pixel size, so the same anchor / position / scale lines it up
                if (L.parent) { try { V.parent = L.parent; } catch (eP) {} }
                V.startTime = L.startTime;
                try { V.inPoint = L.inPoint; V.outPoint = L.outPoint; } catch (eTm) {}

                deselectAll(comp);
                V.selected = true;
                comp.openInViewer();
                var before = comp.numLayers;
                app.executeCommand(findCmd(["Create Shapes from Vector Layer", "벡터 레이어에서 모양 만들기"], 3973));
                var S = null;
                if (comp.numLayers > before) {
                    for (k = 1; k <= comp.numLayers; k++) {
                        var c2 = comp.layer(k);
                        if (c2.index !== V.index && shapeRoot(c2) && c2.selected) { S = c2; break; }
                    }
                    if (!S && V.index > 1 && shapeRoot(comp.layer(V.index - 1))) S = comp.layer(V.index - 1);
                }
                if (!S) stop("Couldn't convert the traced artwork to a shape layer (Layer > Create > Create Shapes from Vector Layer).");
                S.name = L.name + " Vector";
                if (L.parent && !S.parent) { try { S.parent = L.parent; } catch (eP2) {} }
                V.remove();
                try { ai.remove(); } catch (eR) {}
                L.enabled = false;                 // keep the original image, hidden
                made.push(S);
            }
            if (!made.length) stop("Nothing traced — " + (skipped.length ? skipped.join(" · ") : "select an image layer."));
            deselectAll(comp);
            for (i = 0; i < made.length; i++) made[i].selected = true;
            var res = { ok: true, count: made.length, note: (mode === "clean" ? "clean · " + colors + " colors" : "exact · full color") + " · detail " + detail };
            if (skipped.length) res.msg = "skipped: " + skipped.join(", ");
            return res;
        });
    };

    // =====================================================================
    // Bug reports — a .txt per report.
    // Team setup (hub share, OneDrive mirror, reports sent to the hub) is NOT in this file: the team's loader passes it
    // as $.global.MOKIT_SITE = { hosts: [...], share: "MOKIT", local: "<hub folder on the hub Mac>", cloud: true,
    //                            hubName: "…", hubNameKo: "…" }.
    // Without it (MOKIT installed on its own) there is no hub: reports are saved on this computer.
    // With it: reports go to <hub share>/Reports; if the hub can't be reached they wait on this PC and go next time.
    // =====================================================================
    var SITE = $.global.MOKIT_SITE || null;
    var REPORT_HOSTS = (SITE && SITE.hosts) || [];
    var REPORT_SHARE = (SITE && SITE.share) || "MOKIT", REPORT_LOCAL = (SITE && SITE.local) || "", REPORT_SUB = "Reports";
    var HUB = (SITE && SITE.hubName) || "the team folder", HUB_KO = (SITE && SITE.hubNameKo) || "팀 공유 폴더";
    var LOADED_FROM = $.global.MOKIT_SOURCE || "direct";
    var trail = [];        // last actions, newest last: what the person did right before the problem
    var lastErr = null;    // last unexpected error { label, text, line, time }

    function isWin() { return $.os.indexOf("Windows") !== -1; }
    // OneDrive copies of the MOKIT folder, for PCs that aren't on the office network
    //   Mac: ~/Library/CloudStorage/OneDrive-<org>/MOKIT   Win: %USERPROFILE%\OneDrive - <org>\MOKIT
    function cloudFolders() {
        var roots = [], out = [], seen = {}, i, fs;
        if (!SITE || !SITE.cloud) return out;
        try {
            if (isWin()) {
                var envs = [$.getenv("OneDriveCommercial"), $.getenv("OneDrive")];
                for (i = 0; i < envs.length; i++) if (envs[i]) roots.push(envs[i]);
                var home = $.getenv("USERPROFILE");
                if (home) { fs = new Folder(home).getFiles("OneDrive*"); for (i = 0; i < fs.length; i++) if (fs[i] instanceof Folder) roots.push(fs[i].fsName); }
            } else {
                fs = new Folder("~/Library/CloudStorage").getFiles("OneDrive*");
                for (i = 0; i < fs.length; i++) if (fs[i] instanceof Folder) roots.push(fs[i].fsName);
            }
        } catch (e) {}
        for (i = 0; i < roots.length; i++) {
            try {
                var f = new Folder(roots[i] + "/MOKIT");
                if (f.exists && !seen[f.fsName]) { seen[f.fsName] = 1; out.push(f); }
            } catch (e2) {}
        }
        return out;
    }
    // the hub Mac: keep the OneDrive copy up to date with the hub folder, and bring reports from outside PCs home
    function syncCloud(force) {
        var res = { pushed: 0, pulled: 0, skipped: true };
        if (!isAdminMac()) return res;
        var master = new File(REPORT_LOCAL + "/Mokit_core.jsx");
        if (!master.exists) return res;
        // OneDrive is only touched when the core changed since the last copy, or every 6 hours for reports
        var mt = 0; try { mt = master.modified.getTime(); } catch (eM) {}
        var lastPush = parseFloat(loadS("cloud_pushed_mtime", "0")) || 0, lastPull = parseFloat(loadS("cloud_pulled_at", "0")) || 0, now = new Date().getTime();
        if (!force && mt === lastPush && now - lastPull < 6 * 3600 * 1000) return res;
        res.skipped = false;
        saveS("cloud_pulled_at", now);
        var cl = cloudFolders(), i, k;
        for (i = 0; i < cl.length; i++) {
            try {
                var dst = new File(cl[i].fsName + "/Mokit_core.jsx");
                if (!dst.exists || dst.length !== master.length || (dst.modified && master.modified && master.modified.getTime() > dst.modified.getTime() + 1000)) {
                    if (master.copy(dst.fsName)) res.pushed++;
                }
                var ld = new File(REPORT_LOCAL + "/MOKIT.jsx");                 // the loader too, if it's kept there
                if (ld.exists) { var ldd = new File(cl[i].fsName + "/MOKIT.jsx"); if (!ldd.exists || ldd.length !== ld.length) ld.copy(ldd.fsName); }
                var inbox = new Folder(cl[i].fsName + "/" + REPORT_SUB), home = new Folder(REPORT_LOCAL + "/" + REPORT_SUB);
                if (inbox.exists) {
                    if (!home.exists) home.create();
                    var rs = inbox.getFiles("*.txt");
                    for (k = 0; k < rs.length; k++) {
                        var to = home.fsName + "/" + rs[k].name, n = 2;
                        while (new File(to).exists) to = home.fsName + "/" + rs[k].name.replace(/\.txt$/, "_" + (n++) + ".txt");
                        if (rs[k].copy(to)) { rs[k].remove(); res.pulled++; }
                    }
                }
            } catch (e) {}
        }
        if (cl.length) saveS("cloud_pushed_mtime", mt);                         // copied (or already the same)
        return res;
    }

    function shareRoot() {
        var list = [], i;
        if (!SITE) return null;
        try { // the folder this core was loaded from, when it's the real share (not the offline copy)
            var me = new File($.fileName), dir = me.parent;
            if (dir && new File(dir.fsName + "/Mokit_core.jsx").exists && dir.fsName.indexOf(Folder.userData.fsName) !== 0) list.push(dir.fsName);
        } catch (e) {}
        if (isWin()) {
            var clw = cloudFolders();
            for (i = 0; i < clw.length; i++) list.push(clw[i].fsName);         // OneDrive first: an unreachable hub can stall
            for (i = 0; i < REPORT_HOSTS.length; i++) list.push("//" + REPORT_HOSTS[i] + "/" + REPORT_SHARE);
        } else {
            list.push(REPORT_LOCAL, "/Volumes/" + REPORT_SHARE);
            for (i = 1; i <= 3; i++) list.push("/Volumes/" + REPORT_SHARE + "-" + i);
        }
        for (i = 0; i < list.length; i++) {
            try { if (new File(list[i] + "/Mokit_core.jsx").exists) return new Folder(list[i]); } catch (e2) {}
        }
        // Mac: OneDrive only when nothing else is there — touching it can bring up a macOS permission prompt or wait on syncing
        if (!isWin()) {
            var cl = cloudFolders();
            for (i = 0; i < cl.length; i++) { try { if (new File(cl[i].fsName + "/Mokit_core.jsx").exists) return cl[i]; } catch (e3) {} }
        }
        return null;
    }
    function isAdminMac() { try { return !!REPORT_LOCAL && !isWin() && new Folder(REPORT_LOCAL).exists; } catch (e) { return false; } }
    function localReports() {                    // no hub: reports stay on this computer
        var f = new Folder(Folder.userData.fsName + "/MOKIT/Reports");
        try { if (!f.exists) { var up = f.parent; if (!up.exists) up.create(); f.create(); } } catch (e) {}
        return f.exists ? f : null;
    }
    function reportsFolder() {
        if (!SITE) return localReports();
        var r = shareRoot(); if (!r) return null;
        var f = new Folder(r.fsName + "/" + REPORT_SUB);
        try { if (!f.exists) f.create(); } catch (e) {}
        return f.exists ? f : null;
    }
    function pendingFolder() {
        var f = new Folder(Folder.userData.fsName + "/MOKIT/Reports_pending");
        try { if (!f.exists) { var up = f.parent; if (!up.exists) up.create(); f.create(); } } catch (e) {}
        return f;
    }
    function pad2(n) { return (n < 10 ? "0" : "") + n; }
    function stampOf(d) {
        return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()) + "_" + pad2(d.getHours()) + pad2(d.getMinutes()) + pad2(d.getSeconds());
    }
    function whoAmI() {
        var u = "", m = "";
        try { u = system.userName; } catch (e) {}
        if (!u) u = $.getenv("USER") || $.getenv("USERNAME") || "user";
        try { m = system.machineName; } catch (e2) {}
        if (!m) m = $.getenv("COMPUTERNAME") || $.getenv("HOSTNAME") || "";
        return { user: u, machine: m };
    }
    function safeName(t) { return String(t).replace(/[^A-Za-z0-9가-힣._-]+/g, "-").replace(/^-+|-+$/g, "").substr(0, 40) || "x"; }
    function layerKind(L) {
        try {
            if (L instanceof CameraLayer) return "camera";
            if (L instanceof LightLayer) return "light";
            if (L instanceof TextLayer) return "text";
            if (L instanceof ShapeLayer) return "shape";
            if (L.nullLayer) return "null";
            if (L.adjustmentLayer) return "adjustment";
            var src = L.source;
            if (src instanceof CompItem) return "precomp";
            if (src && src.mainSource instanceof SolidSource) return "solid";
            if (src && src.mainSource instanceof FileSource) {
                var n = src.mainSource.file ? src.mainSource.file.name : src.name;
                return "footage (" + n.substr(n.lastIndexOf(".") + 1) + ")";
            }
        } catch (e) {}
        return "layer";
    }
    function contextText() {
        var o = [], w = whoAmI(), i;
        o.push("MOKIT     v" + VERSION + "  (" + LOADED_FROM + ")");
        try { o.push("AE        " + app.version + "  · " + (app.isoLanguage || "")); } catch (e) {}
        o.push("OS        " + $.os);
        o.push("PC        " + w.user + (w.machine ? " @ " + w.machine : ""));
        try {
            var c = app.project ? app.project.activeItem : null;
            if (c instanceof CompItem) {
                o.push("Comp      \"" + c.name + "\"  " + c.width + "×" + c.height + "  " + Math.round(c.frameRate * 100) / 100 + "fps  · CTI " +
                    Math.round(c.time / c.frameDuration) + "f / " + Math.round(c.duration / c.frameDuration) + "f  · " + c.numLayers + " layers");
                var sel = c.selectedLayers;
                o.push("Selected  " + sel.length + " layer(s), " + c.selectedProperties.length + " propert(ies)");
                for (i = 0; i < sel.length && i < 20; i++) {
                    var L = sel[i], bits = [];
                    try { if (L.threeDLayer) bits.push("3D"); } catch (e1) {}
                    try { if (L.parent) bits.push("parent: " + L.parent.name); } catch (e2) {}
                    try { var P = L.property("ADBE Transform Group").property("ADBE Position"); if (P.dimensionsSeparated) bits.push("sep XYZ"); else if (P.numKeys) bits.push(P.numKeys + " pos keys"); } catch (e3) {}
                    try { if (L.locked) bits.push("locked"); } catch (e4) {}
                    try {
                        var TG = L.property("ADBE Transform Group"), rz = TG.property("ADBE Rotate Z").value;
                        if (rz) bits.push("rot " + Math.round(rz * 10) / 10);
                        if (L.threeDLayer) {
                            var ori = TG.property("ADBE Orientation").value, rx = TG.property("ADBE Rotate X").value, ry = TG.property("ADBE Rotate Y").value;
                            if (ori[0] || ori[1] || ori[2]) bits.push("orient " + Math.round(ori[0]) + "," + Math.round(ori[1]) + "," + Math.round(ori[2]));
                            if (rx || ry) bits.push("rotXY " + Math.round(rx) + "," + Math.round(ry));
                        }
                        if (L.collapseTransformation) bits.push("collapse");
                    } catch (e6) {}
                    try { var mk = L.property("ADBE Mask Parade"); if (mk && mk.numProperties) bits.push(mk.numProperties + " mask"); } catch (e5) {}
                    o.push("   #" + L.index + "  " + L.name + "  [" + layerKind(L) + "]" + (bits.length ? "  " + bits.join(", ") : ""));
                }
                if (sel.length > 20) o.push("   … +" + (sel.length - 20) + " more");
                try {
                    var cams = [];
                    for (var ci = 1; ci <= c.numLayers; ci++) if (c.layer(ci) instanceof CameraLayer) cams.push(c.layer(ci).name + (c.layer(ci).enabled ? "" : " (off)"));
                    if (cams.length) o.push("Cameras   " + cams.join(", "));
                } catch (eCam) {}
            } else o.push("Comp      (no active comp)");
        } catch (eC) { o.push("Comp      (couldn't read: " + eC.message + ")"); }
        if (trail.length) {
            o.push("", "Last actions (oldest → newest)");
            for (i = 0; i < trail.length; i++) o.push("   " + trail[i]);
        }
        return o.join("\n");
    }
    // returns "shared" | "pending" | "" (couldn't write at all)
    function writeReport(kind, body) {
        var now = new Date(), w = whoAmI();
        var nm = stampOf(now) + "_" + safeName(w.user) + "_" + safeName(kind) + ".txt";
        var text = "MOKIT report · " + kind + " · " + now.toString() + "\n" + new Array(48).join("─") + "\n" + body + "\n\n" + new Array(48).join("─") + "\n" + contextText() + "\n";
        function put(dir) {
            if (!dir) return false;
            try {
                var f = new File(dir.fsName + "/" + nm), n = 2;
                while (f.exists) f = new File(dir.fsName + "/" + nm.replace(/\.txt$/, "_" + (n++) + ".txt")); // never overwrite
                f.encoding = "UTF-8"; f.lineFeed = isWin() ? "Windows" : "Unix";
                if (!f.open("w")) return false;
                f.write("﻿" + text); f.close();
                return f.exists;
            } catch (e) { return false; }
        }
        if (put(reportsFolder())) { if (!SITE) return "local"; flushReports(); return "shared"; }
        if (put(pendingFolder())) return "pending";
        return "";
    }
    // send reports that were saved while the hub was off
    function flushReports() {
        if (!SITE) return 0;
        try {
            var pf = new Folder(Folder.userData.fsName + "/MOKIT/Reports_pending");
            if (!pf.exists) return 0;
            var fs = pf.getFiles("*.txt"); if (!fs.length) return 0;
            var dst = reportsFolder(); if (!dst) return 0;
            var n = 0;
            for (var i = 0; i < fs.length; i++) {
                var to = dst.fsName + "/" + fs[i].name, k = 2;
                while (new File(to).exists) to = dst.fsName + "/" + fs[i].name.replace(/\.txt$/, "_" + (k++) + ".txt");
                if (fs[i].copy(to)) { fs[i].remove(); n++; }
            }
            return n;
        } catch (e) { return 0; }
    }
    function sentNote(where) {
        if (where === "local") {
            var lf = localReports();
            return "The report is saved on this computer" + (lf ? ":\n" + lf.fsName : ".") + "\nPlease send it to support.\n리포트가 이 컴퓨터에 저장됐어요. 이 파일을 지원 담당자에게 보내 주세요.";
        }
        return where === "shared" ? "A report was sent to " + HUB + " (Reports).\n리포트가 " + HUB_KO + "(Reports)으로 전송됐어요."
             : (where === "pending" ? HUB + " isn't reachable — the report is saved and will be sent next time.\n" + HUB_KO + "에 연결이 안 돼서 리포트를 보관했다가 다음 실행 때 보내요."
             : "Couldn't save a report. Check Preferences > Scripting & Expressions > \"Allow Scripts to Write Files and Access Network\".\n리포트 저장 실패: 환경설정 > 스크립팅 및 표현식 > '스크립트의 파일 쓰기 및 네트워크 액세스 허용'을 켜 주세요.");
    }
    function trailPush(label, how) {
        var d = new Date();
        trail.push(pad2(d.getHours()) + ":" + pad2(d.getMinutes()) + ":" + pad2(d.getSeconds()) + "  " + label + "  → " + how);
        if (trail.length > 12) trail.shift();
    }
    // any unexpected script error: report it automatically, tell the person once
    function autoReport(label, e) {
        var errTxt = e.toString() + (e.line ? "  (line " + e.line + ")" : "");
        lastErr = { label: label, text: errTxt, time: new Date() };
        var st = ""; try { st = $.stack; } catch (eS) {}
        return writeReport("error-" + label, "Automatic report — unexpected error\nAction    " + label + "\nError     " + errTxt + (st ? "\nStack\n" + st : ""));
    }
    API.flushReports = flushReports;
    // the hub Mac, a few seconds after the panel is up: mirror to OneDrive / bring reports home (never blocks the panel opening)
    API._syncCloudLater = function () {
        try {
            var sc = syncCloud(false);
            if (sc.skipped || !API.report) return;
            if (sc.pushed) API.report("✓ OneDrive copy updated to v" + VERSION, "ok");
            if (sc.pulled) API.report("(!) " + sc.pulled + " report" + (sc.pulled === 1 ? "" : "s") + " from OneDrive — report button › Open Reports folder", "warn");
        } catch (e) {}
    };
    API.sendReport = function (text) { return writeReport("user", text || "(no description)"); };

    function loadS(k, d) {
        try { if (app.settings.haveSetting(SECTION, k)) return app.settings.getSetting(SECTION, k); } catch (e) {}
        return d;
    }
    function saveS(k, v) { try { app.settings.saveSetting(SECTION, k, String(v)); } catch (e) {} }

    function buildUI(thisObj) {
        // ---------- palette (neutral graphite + one blue accent) ----------
        var C = {
            bg: [0.137, 0.137, 0.141], card: [0.172, 0.172, 0.178],
            tile: [0.235, 0.235, 0.243], tileHi: [0.295, 0.295, 0.305], press: [0.20, 0.20, 0.21],
            accent: [0.29, 0.62, 1.0], accentOn: [0.20, 0.47, 0.82], accentHi: [0.27, 0.56, 0.92],
            text: [0.80, 0.80, 0.82], dim: [0.52, 0.52, 0.55], white: [1, 1, 1],
            ok: [0.45, 0.75, 1.0], warn: [0.95, 0.82, 0.30], err: [1.0, 0.55, 0.20]   // colour-blind safe: blue / yellow / orange
        };
        var FONT_B = ScriptUI.newFont("dialog", ScriptUI.FontStyle.BOLD, 10);
        var FONT_S = ScriptUI.newFont("dialog", ScriptUI.FontStyle.REGULAR, 9);
        var FONT_H = ScriptUI.newFont("dialog", ScriptUI.FontStyle.BOLD, 9);
        var FONT_T = ScriptUI.newFont("dialog", ScriptUI.FontStyle.BOLD, 13);

        // ---------- drawing helpers ----------
        function brush(g, c, a) { return g.newBrush(g.BrushType.SOLID_COLOR, [c[0], c[1], c[2], a === undefined ? 1 : a]); }
        function pen(g, c, w, a) { return g.newPen(g.PenType.SOLID_COLOR, [c[0], c[1], c[2], a === undefined ? 1 : a], w || 1); }
        // rounded rectangle path with smooth arc corners
        function rr(g, x, y, w, h, r) {
            r = Math.max(0, Math.min(r, w / 2, h / 2));
            var n = 5, cs = [[x + r, y + r, Math.PI], [x + w - r, y + r, 1.5 * Math.PI], [x + w - r, y + h - r, 0], [x + r, y + h - r, 0.5 * Math.PI]];
            g.newPath();
            for (var i = 0; i < 4; i++) {
                for (var j = 0; j <= n; j++) {
                    var a = cs[i][2] + (Math.PI / 2) * j / n;
                    var px = cs[i][0] + r * Math.cos(a), py = cs[i][1] + r * Math.sin(a);
                    if (i === 0 && j === 0) g.moveTo(px, py); else g.lineTo(px, py);
                }
            }
            g.closePath();
        }
        function pill(g, b, x, y, w, h) { rr(g, x, y, w, h, Math.min(w, h) / 2); g.fillPath(b); }
        function frame(g, p, x, y, w, h, r) { rr(g, x, y, w, h, r); g.strokePath(p); }
        function line(g, p, x1, y1, x2, y2) { g.newPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.strokePath(p); }
        function poly(g, pts, closed) {
            g.newPath(); g.moveTo(pts[0][0], pts[0][1]);
            for (var i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
            if (closed) g.closePath();
        }
        function dot(g, b, x, y, r) { g.newPath(); g.ellipsePath(x - r, y - r, r * 2, r * 2); g.fillPath(b); }

        // ---------- icons (16×16, rounded) ----------
        var IC = {
            anchor: function (code) {
                return function (g, x, y, s, c) {
                    var f = ANCHORS[code];
                    frame(g, pen(g, c, 1, 0.45), x + 1.5, y + 1.5, s - 3, s - 3, 3);
                    dot(g, brush(g, C.accent), x + 1.5 + (s - 3) * f[0], y + 1.5 + (s - 3) * f[1], 2.8);
                };
            },
            text: function (g, x, y, s, c) {
                frame(g, pen(g, c, 1, 0.4), x + 0.5, y + 0.5, 15, 15, 3.5);
                var b = brush(g, c);
                pill(g, b, x + 4, y + 4, 8, 2.4);
                pill(g, b, x + 6.8, y + 4, 2.4, 8.5);
                dot(g, brush(g, C.accent), x + 8, y + 8, 1.5);
            },
            ease: function (type) {
                return function (g, x, y, s, c) {
                    var pts = [];
                    for (var i = 0; i <= 16; i++) {
                        var t = i / 16, v;
                        if (type === "in") v = 1 - Math.pow(1 - t, 2.4);
                        else if (type === "out") v = Math.pow(t, 2.4);
                        else v = t * t * (3 - 2 * t);
                        pts.push([x + 2 + t * (s - 4), y + s - 2 - v * (s - 4)]);
                    }
                    poly(g, pts, false); g.strokePath(pen(g, c, 2));
                    var hot = brush(g, C.accent), cold = brush(g, c, 0.6);
                    dot(g, (type === "out" || type === "both") ? hot : cold, x + 2, y + s - 2, 2.4);
                    dot(g, (type === "in" || type === "both") ? hot : cold, x + s - 2, y + 2, 2.4);
                };
            },
            bars: function (offs, playhead) {
                return function (g, x, y, s, c) {
                    var b = brush(g, c);
                    if (playhead) pill(g, brush(g, C.accent), x + 0.5, y, 1.6, 16);
                    for (var i = 0; i < 4; i++) pill(g, b, x + 2 + offs[i], y + 1 + i * 3.8, 6, 2.6);
                };
            },
            vbars: function (hs) {
                return function (g, x, y, s, c) {
                    var b = brush(g, c);
                    for (var i = 0; i < 4; i++) pill(g, b, x + 1 + i * 4, y + 15 - hs[i], 2.8, hs[i]);
                };
            },
            hbars: function (ls) {
                return function (g, x, y, s, c) {
                    var b = brush(g, c);
                    for (var i = 0; i < 3; i++) pill(g, b, x, y + 2 + i * 5, ls[i], 2.8);
                    var p = pen(g, C.accent, 1.5);
                    line(g, p, x + 14.5, y + 2.5, x + 14.5, y + 13.5);
                    poly(g, [[x + 12.5, y + 4.5], [x + 14.5, y + 2], [x + 16.5, y + 4.5]], false); g.strokePath(p);
                    poly(g, [[x + 12.5, y + 11.5], [x + 14.5, y + 14], [x + 16.5, y + 11.5]], false); g.strokePath(p);
                };
            },
            reveal: function (dir) {
                var ang = { left: 0, top: 90, right: 180, bottom: 270 }[dir] * Math.PI / 180;
                return function (g, x, y, s, c) {
                    function R(px, py) {
                        var dx = px - 8, dy = py - 8;
                        return [x + 8 + dx * Math.cos(ang) - dy * Math.sin(ang), y + 8 + dx * Math.sin(ang) + dy * Math.cos(ang)];
                    }
                    // rounded frame drawn axis-aligned, placed on the far side of the arrow
                    var fx = dir === "left" ? 6 : (dir === "right" ? 1 : 2.5), fy = dir === "top" ? 6 : (dir === "bottom" ? 1 : 2.5);
                    var fw = (dir === "left" || dir === "right") ? 9 : 11, fh = (dir === "top" || dir === "bottom") ? 9 : 11;
                    frame(g, pen(g, c, 1, 0.5), x + fx + 0.5, y + fy + 0.5, fw, fh, 3);
                    var a = R(0.5, 8), b = R(8.5, 8);
                    var p = pen(g, C.accent, 2);
                    line(g, p, a[0], a[1], b[0], b[1]);
                    poly(g, [R(6.5, 4.8), R(10, 8), R(6.5, 11.2)], false); g.strokePath(p);
                };
            }
        };

        IC.pack = function (g, x, y, s, c) {
            frame(g, pen(g, c, 1.5), x + 1, y + 1, 14, 14, 3.5);
            rr(g, x + 3.8, y + 4, 5.5, 4, 1.5); g.fillPath(brush(g, C.accent));
            rr(g, x + 6.5, y + 9.2, 5.8, 3.6, 1.5); g.fillPath(brush(g, c));
        };

        IC.split = function (g, x, y, s, c) {
            rr(g, x + 0.5, y + 2, 6.5, 12, 2.5); g.fillPath(brush(g, c));
            rr(g, x + 9, y + 2, 6.5, 5.5, 2.5); g.fillPath(brush(g, C.accent));
            rr(g, x + 9, y + 8.5, 6.5, 5.5, 2.5); g.fillPath(brush(g, c, 0.6));
        };

        IC.overshoot = function (g, x, y, s, c) {
            var pts = [];
            for (var i = 0; i <= 18; i++) {
                var tt = i / 18, v = 1 - Math.exp(-5 * tt) * Math.cos(9 * tt);
                pts.push([x + 1 + tt * 14, y + 14 - v * 9]);
            }
            line(g, pen(g, c, 1, 0.35), x + 1, y + 5, x + 15, y + 5);
            poly(g, pts, false); g.strokePath(pen(g, C.accent, 1.8));
        };
        IC.wiggle = function (g, x, y, s, c) {
            poly(g, [[x + 0.5, y + 9], [x + 3, y + 4], [x + 5.5, y + 12], [x + 8, y + 5], [x + 10.5, y + 11], [x + 13, y + 6], [x + 15.5, y + 9]], false);
            g.strokePath(pen(g, C.accent, 1.8));
        };

        IC.gear = function (g, x, y, s, c) {
            var cx = x + 8, cy = y + 8, p = pen(g, c, 2);
            for (var i = 0; i < 8; i++) {
                var a = i * Math.PI / 4;
                line(g, p, cx + Math.cos(a) * 4.5, cy + Math.sin(a) * 4.5, cx + Math.cos(a) * 7, cy + Math.sin(a) * 7);
            }
            g.newPath(); g.ellipsePath(cx - 4.5, cy - 4.5, 9, 9); g.strokePath(pen(g, c, 1.8));
            dot(g, brush(g, C.accent), cx, cy, 1.8);
        };

        IC.bug = function (g, x, y, s, c) { // speech bubble with "!"
            var p = pen(g, c, 1.6);
            rr(g, x + 1, y + 1.5, 14, 10.5, 3); g.strokePath(p);
            line(g, p, x + 4.5, y + 12, x + 3.5, y + 15.5); line(g, p, x + 3.5, y + 15.5, x + 8, y + 12);
            line(g, pen(g, C.accent, 1.9), x + 8, y + 3.6, x + 8, y + 7.6);
            dot(g, brush(g, C.accent), x + 8, y + 9.7, 1.1);
        };

        IC.trace = function (g, x, y, s, c) {
            frame(g, pen(g, c, 1, 0.4), x + 0.5, y + 0.5, 15, 15, 3.5);
            g.newPath(); g.moveTo(x + 3, y + 12);
            var pts = [];
            for (var i = 0; i <= 12; i++) { var tt = i / 12; pts.push([x + 3 + tt * 10, y + 12 - Math.sin(tt * Math.PI) * 8]); }
            poly(g, pts, false); g.strokePath(pen(g, C.accent, 1.8));
            var b = brush(g, c);
            rr(g, x + 1.5, y + 10.5, 3, 3, 0.8); g.fillPath(b);
            rr(g, x + 11.5, y + 10.5, 3, 3, 0.8); g.fillPath(b);
            rr(g, x + 6.5, y + 2.5, 3, 3, 0.8); g.fillPath(brush(g, C.accent));
        };

        IC.scale100 = function (g, x, y, s, c) {
            frame(g, pen(g, c, 1, 0.45), x + 0.5, y + 0.5, 15, 15, 3.5);
            rr(g, x + 3.5, y + 3.5, 9, 9, 2.5); g.fillPath(brush(g, c));
            var p = pen(g, C.accent, 1.5);
            line(g, p, x + 11, y + 5, x + 14.5, y + 1.5); line(g, p, x + 11, y + 1.5, x + 14.5, y + 1.5); line(g, p, x + 14.5, y + 1.5, x + 14.5, y + 5);
        };
        IC.merge = function (g, x, y, s, c) {
            rr(g, x + 0.5, y + 1, 5, 5, 2); g.fillPath(brush(g, c, 0.6));
            rr(g, x + 0.5, y + 10, 5, 5, 2); g.fillPath(brush(g, c, 0.6));
            var p = pen(g, c, 1.4);
            line(g, p, x + 6, y + 3.5, x + 8.5, y + 8); line(g, p, x + 6, y + 12.5, x + 8.5, y + 8);
            rr(g, x + 9.5, y + 3.5, 6.5, 9, 2.5); g.fillPath(brush(g, C.accent));
        };
        IC.reverse = function (g, x, y, s, c) {
            var b = brush(g, c);
            pill(g, b, x, y + 2, 9, 2.6); pill(g, b, x, y + 6.7, 6.5, 2.6); pill(g, b, x, y + 11.4, 4, 2.6);
            var p = pen(g, C.accent, 1.5);
            line(g, p, x + 12, y + 2.5, x + 12, y + 13.5);
            poly(g, [[x + 10, y + 4.5], [x + 12, y + 2], [x + 14, y + 4.5]], false); g.strokePath(p);
            line(g, p, x + 15.5, y + 2.5, x + 15.5, y + 13.5);
            poly(g, [[x + 13.5, y + 11.5], [x + 15.5, y + 14], [x + 17.5, y + 11.5]], false); g.strokePath(p);
        };

        IC.packBottom = function (g, x, y, s, c) {
            frame(g, pen(g, c, 1.5), x + 1, y + 1, 14, 14, 3.5);
            rr(g, x + 5, y + 4, 6, 2.6, 1.2); g.fillPath(brush(g, c, 0.6));
            rr(g, x + 4.5, y + 7.5, 7, 2.6, 1.2); g.fillPath(brush(g, c, 0.6));
            rr(g, x + 3.5, y + 11, 9, 2.6, 1.2); g.fillPath(brush(g, C.accent));
        };
        IC.packFit = function (g, x, y, s, c) {
            frame(g, pen(g, c, 1.5), x + 1, y + 1, 14, 14, 3.5);
            rr(g, x + 3.5, y + 3.5, 9, 4, 1.5); g.fillPath(brush(g, C.accent));
            rr(g, x + 3.5, y + 8.5, 9, 4, 1.5); g.fillPath(brush(g, c));
        };

        // ---------- window ----------
        var w = (thisObj instanceof Panel) ? thisObj : new Window("palette", NAME, undefined, { resizeable: true });
        if (w instanceof Window) w.preferredSize = [290, 640];
        w.orientation = "column";
        w.alignChildren = ["fill", "top"];
        w.spacing = 0;
        w.margins = 0;
        function setBg(ctrl, c) { ctrl.graphics.backgroundColor = ctrl.graphics.newBrush(ctrl.graphics.BrushType.SOLID_COLOR, [c[0], c[1], c[2], 1]); }
        function setFg(ctrl, c) { ctrl.graphics.foregroundColor = ctrl.graphics.newPen(ctrl.graphics.PenType.SOLID_COLOR, [c[0], c[1], c[2], 1], 1); }
        setBg(w, C.bg);

        // fixed top bar (title + status) · scrollable body (cards) + scrollbar
        var topBar = w.add("group");
        topBar.orientation = "column"; topBar.alignChildren = ["fill", "top"];
        topBar.margins = [6, 6, 6, 4]; topBar.spacing = 3;
        var body = w.add("group");
        body.orientation = "row"; body.alignChildren = ["fill", "top"]; body.alignment = ["fill", "fill"];
        body.spacing = 0; body.margins = 0;
        var view = body.add("panel", undefined, undefined, { borderStyle: "none" }); // panels clip their children
        view.orientation = "column"; view.alignChildren = ["fill", "top"]; view.alignment = ["fill", "fill"];
        view.margins = 0; view.spacing = 0;
        setBg(view, C.bg);
        var content = view.add("group");
        content.orientation = "column"; content.alignChildren = ["fill", "top"]; content.alignment = ["fill", "top"];
        content.spacing = 6; content.margins = [6, 2, 4, 8];

        // which sections show (⚙ settings) — switched-off cards are built into a window that is never shown
        var SECTIONS = [
            ["anchor", "Anchor · Text · Scale", "앵커 9방향 · Text Fix · 100% · 0°"],
            ["influence", "Keyframe Influence", "키프레임 영향력 (In / Out / Both)"],
            ["timing", "Timing", "레이어·키프레임 순차 / 역순 / 정렬 / 랜덤"],
            ["expr", "Expression", "loopOut · Overshoot · Wiggle"],
            ["arrange", "Arrange by Value", "값 균등 분산 · 순서 정렬 · 순서 뒤집기"],
            ["shape", "Split / Merge (shape · text)", "셰이프·텍스트 쪼개기 / 합치기"],
            ["reveal", "Reveal", "프리컴프 / 마스크 리빌 애니메이션"],
            ["precomp", "Precomp (Pack)", "Largest / Fit All 프리컴프"]
        ];
        function isShown(key) { return loadS("show_" + key, "true") === "true"; }
        var hiddenWin = null;
        function hiddenHost() { if (!hiddenWin) hiddenWin = new Window("palette", "MOKIT hidden"); return hiddenWin; }
        var SBW = 20;
        var sb = body.add("scrollbar", undefined, 0, 0, 0);
        sb.preferredSize = [SBW, 40]; sb.alignment = ["right", "top"];
        sb.helpTip = "Scroll / 스크롤";
        sb.onChanging = sb.onChange = function () { content.location = [content.location[0], -Math.round(this.value)]; };

        function updateScroll() {
            try {
                var ch = content.size[1];
                var visH = Math.min(view.size[1], w.size[1] - body.location[1]);
                if (!(visH > 0)) return;
                var max = Math.max(0, Math.ceil(ch - visH));
                sb.maxvalue = max;
                if (sb.value > max) sb.value = max;
                sb.stepdelta = 40;
                sb.jumpdelta = Math.max(30, visH - 40);
                sb.enabled = max > 0;
                sb.size = [SBW, visH];
                sb.location = [body.size[0] - SBW, 0];
                content.location = [content.location[0], -Math.round(sb.value)];
            } catch (e) {}
        }
        function relayout() { w.layout.layout(true); w.layout.resize(); updateScroll(); }
        w.mokitRefresh = function () { try { w.layout.resize(); } catch (e) {} updateScroll(); };

        // ---------- status bar ----------
        var status = null;
        var IDLE = "Hover a button for info · ↑/↓ nudges numbers";
        var last = { m: IDLE, k: "hint" };
        function showStatus(m, k) {
            if (!status) return;
            setFg(status, k === "ok" ? C.ok : (k === "err" ? C.err : (k === "warn" ? C.warn : C.dim)));
            status.text = m;
        }
        API.report = function (m, k) { last = { m: m, k: k }; showStatus(m, k); };

        // ---------- custom button ----------
        function drawBtn(b, st, o) {
            var g = b.graphics, W = b.size[0], H = b.size[1];
            var on = o.isOn ? o.isOn() : false;
            var hover = st.mouseOver, down = st.leftButtonPressed;
            var bg = on ? (hover ? C.accentHi : C.accentOn) : (down ? C.press : (hover ? C.tileHi : C.tile));
            rr(g, 0, 0, W, H, 5); g.fillPath(brush(g, bg));
            var fc = (on || hover) ? C.white : C.text;
            var font = o.small ? FONT_S : FONT_B, S = 16, m, ix, iy;
            if (o.icon && o.label && o.stack) {
                m = g.measureString(o.label, font);
                iy = Math.round((H - (S + 2 + m[1])) / 2); ix = Math.round((W - S) / 2);
                o.icon(g, ix, iy, S, fc);
                g.drawString(o.label, pen(g, fc), Math.round((W - m[0]) / 2), iy + S + 2, font);
            } else if (o.icon && o.label) {
                m = g.measureString(o.label, font);
                ix = Math.round((W - (S + 5 + m[0])) / 2); iy = Math.round((H - S) / 2);
                o.icon(g, ix, iy, S, fc);
                g.drawString(o.label, pen(g, fc), ix + S + 5, Math.round((H - m[1]) / 2), font);
            } else if (o.icon) {
                o.icon(g, Math.round((W - S) / 2), Math.round((H - S) / 2), S, fc);
            } else if (o.label) {
                m = g.measureString(o.label, font);
                g.drawString(o.label, pen(g, fc), Math.round((W - m[0]) / 2), Math.round((H - m[1]) / 2), font);
            }
        }
        function makeBtn(parent, o) {
            var b = parent.add("iconbutton", undefined, undefined, { style: "toolbutton" });
            b.preferredSize = [o.w || 40, o.h || 26];
            if (o.fill) b.alignment = ["fill", "center"];
            b.helpTip = o.tip || "";
            b.onDraw = function (st) { drawBtn(this, st, o); };
            b.onClick = function () {
                try { if (o.onClick) o.onClick(); }
                catch (eB) {
                    var nm = o.hint || o.label || "button";
                    trailPush(nm, "ERROR " + eB.toString());
                    alert(nm + "\n" + eB.toString() + (eB.line ? "\n(line " + eB.line + ")" : "") + "\n\n" + sentNote(autoReport("ui-" + nm, eB)), NAME);
                }
            };
            b.addEventListener("mouseover", function () { if (o.hint) showStatus(o.hint, "hint"); });
            b.addEventListener("mouseout", function () { showStatus(last.m, last.k); });
            return b;
        }
        function repaint(list) { for (var i = 0; i < list.length; i++) { try { list[i].hide(); list[i].show(); } catch (e) {} } }

        // ---------- layout helpers ----------
        // a card = clickable header (fold / unfold) + body group; returns the body
        function card(title, key) {
            var shown = isShown(key);
            var p = (shown ? content : hiddenHost()).add("group");
            p.orientation = "column"; p.alignChildren = ["fill", "top"];
            p.margins = [8, 4, 8, 8]; p.spacing = 4;
            setBg(p, C.card);
            var collapsed = loadS("fold_" + key, "false") === "true";
            var hb = p.add("iconbutton", undefined, undefined, { style: "toolbutton" });
            hb.preferredSize = [60, 18]; hb.alignment = ["fill", "top"];
            hb.helpTip = "Click to fold / unfold\n클릭하면 접기 / 펼치기";
            var b = p.add("group");
            b.orientation = "column"; b.alignChildren = ["fill", "top"]; b.spacing = 5; b.margins = 0;
            hb.onDraw = function (st) {
                var g = this.graphics, W = this.size[0], H = this.size[1];
                g.newPath(); g.rectPath(0, 0, W, H); g.fillPath(brush(g, C.card));
                var col = st.mouseOver ? C.text : C.dim;
                var m = g.measureString(title, FONT_H);
                g.drawString(title, pen(g, col), 0, Math.round((H - m[1]) / 2), FONT_H);
                var cx = W - 7, cy = H / 2, cp = pen(g, collapsed ? C.accent : col, 1.5);
                if (collapsed) poly(g, [[cx - 2, cy - 4], [cx + 2, cy], [cx - 2, cy + 4]], false);
                else poly(g, [[cx - 4, cy - 2], [cx, cy + 2], [cx + 4, cy - 2]], false);
                g.strokePath(cp);
            };
            function apply() {
                b.visible = !collapsed;
                b.maximumSize.height = collapsed ? 0 : 10000;
                p.margins = collapsed ? [8, 4, 8, 4] : [8, 4, 8, 8];
            }
            var rec = {
                key: key, p: p,
                get: function () { return collapsed; },
                set: function (v) {
                    if (collapsed === v) return;
                    collapsed = v; saveS("fold_" + key, collapsed);
                    apply(); repaint([hb]);
                }
            };
            if (shown) CARDS.push(rec);
            hb.onClick = function () {
                var alt = false;
                try { alt = ScriptUI.environment.keyboardState.altKey; } catch (eK) {}
                if (alt) { for (var i = 0; i < CARDS.length; i++) CARDS[i].set(CARDS[i] !== rec); } // solo this card
                else rec.set(!collapsed);
                relayout();
                if (alt) goTo(key);
            };
            hb.addEventListener("mouseover", function () { showStatus((collapsed ? "Unfold  " : "Fold  ") + title + "   ·   Alt+click: open only this", "hint"); });
            hb.addEventListener("mouseout", function () { showStatus(last.m, last.k); });
            apply();
            return b;
        }
        var CARDS = [];
        function findCard(key) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].key === key) return CARDS[i]; return null; }
        // scroll so a card sits at the top (unfolds it first if folded)
        function goTo(key) {
            var r = findCard(key);
            if (!r) return;
            if (r.get()) { r.set(false); relayout(); }
            var y = Math.max(0, Math.min(sb.maxvalue, r.p.location[1] - 4));
            sb.value = y;
            content.location = [content.location[0], -Math.round(y)];
        }
        function row(p, fillKids) {
            var g = p.add("group");
            g.orientation = "row"; g.spacing = 4;
            g.alignChildren = fillKids ? ["fill", "center"] : ["left", "center"];
            return g;
        }
        function dimText(p, txt, width) {
            var s = p.add("statictext", undefined, txt);
            s.graphics.font = FONT_S; setFg(s, C.dim);
            s.alignment = ["left", "center"];
            if (width) s.preferredSize.width = width;
            return s;
        }
        function numField(p, key, def, chars, lo, hi, hint) {
            var e = p.add("edittext", undefined, loadS(key, def));
            e.characters = chars; e.alignment = ["left", "center"];
            function commit(v) { v = clamp(v, lo, hi); e.text = String(v); saveS(key, e.text); }
            e.onChange = function () { var v = parseFloat(e.text); commit(isNaN(v) ? parseFloat(def) : v); };
            e.addEventListener("keydown", function (k) {
                var d = k.keyName === "Up" ? 1 : (k.keyName === "Down" ? -1 : 0);
                if (!d) return;
                var v = parseFloat(e.text); if (isNaN(v)) v = parseFloat(def);
                commit(v + d * (k.shiftKey ? 10 : 1));
                k.preventDefault();
            });
            if (hint) {
                e.helpTip = hint;
                e.addEventListener("mouseover", function () { showStatus(hint.split("\n")[0], "hint"); });
                e.addEventListener("mouseout", function () { showStatus(last.m, last.k); });
            }
            e.read = function () { var v = parseFloat(e.text); if (isNaN(v)) v = parseFloat(def); commit(v); return clamp(v, lo, hi); };
            return e;
        }

        // ---------- header ----------
        var hd = topBar.add("group");
        hd.orientation = "row"; hd.alignChildren = ["left", "center"]; hd.margins = [2, 0, 0, 0]; hd.spacing = 6;
        var tt = hd.add("statictext", undefined, "MOKIT");
        tt.graphics.font = FONT_T; setFg(tt, C.accent);
        var vv = hd.add("statictext", undefined, "motion toolkit  v" + VERSION);
        vv.graphics.font = FONT_S; setFg(vv, C.dim); vv.alignment = ["fill", "center"];
        makeBtn(hd, {
            w: 22, h: 20, icon: IC.gear, hint: "Settings: choose which sections to show",
            tip: "Settings — check only the sections you use; the rest disappear from the panel\n설정: 쓰는 기능만 체크해서 패널을 간단하게",
            onClick: function () { openSettings(); }
        });
        makeBtn(hd, {
            w: 22, h: 20, icon: IC.bug, hint: SITE ? "Report a problem to " + HUB + " (Reports)" : "Report a problem (saved on this computer)",
            tip: "Report a problem — describe what happened; MOKIT adds the comp, selected layers and your last actions\n문제 신고: 무슨 일이 있었는지 적으면 컴프·선택 레이어·최근 작업 기록이 함께 " + (SITE ? HUB_KO + "(으)로 전송돼요" : "이 컴퓨터에 저장돼요"),
            onClick: function () { openReport(); }
        });
        makeBtn(hd, { w: 22, h: 20, label: "?", hint: "Quick guide", tip: "Quick guide / 사용법", onClick: function () { showHelp(); } });

        // jump bar: one click to any card
        var jb = topBar.add("group");
        jb.orientation = "row"; jb.alignChildren = ["fill", "center"]; jb.spacing = 3;
        var JUMPS = [["ANC", "anchor", "Anchor · Text · Scale"], ["EASE", "influence", "Keyframe Influence"], ["TIME", "timing", "Timing"], ["EXP", "expr", "Expression"],
                     ["ARR", "arrange", "Arrange by Value"], ["SPL", "shape", "Split / Merge"], ["REV", "reveal", "Reveal"], ["PRE", "precomp", "Precomp"]];
        function jumpBtn(j) {
            makeBtn(jb, {
                w: 24, h: 18, fill: true, small: true, label: j[0],
                hint: "Go to " + j[2] + "   ·   Alt+click: open only this",
                tip: "Go to " + j[2] + " (unfolds it)\nAlt+click: open only this card, fold the rest\n\n" + j[2] + " 카드로 바로 이동 · Alt+클릭: 이 카드만 펼치기",
                onClick: function () {
                    var alt = false;
                    try { alt = ScriptUI.environment.keyboardState.altKey; } catch (eK) {}
                    if (alt) {
                        var me = findCard(j[1]);
                        for (var i = 0; i < CARDS.length; i++) CARDS[i].set(CARDS[i] !== me);
                        relayout();
                    }
                    goTo(j[1]);
                }
            });
        }
        for (var ji = 0; ji < JUMPS.length; ji++) if (isShown(JUMPS[ji][1])) jumpBtn(JUMPS[ji]);

        // status line under the title, always visible while scrolling
        status = topBar.add("statictext", undefined, IDLE);
        status.graphics.font = FONT_S;
        status.alignment = ["fill", "top"];
        status.characters = 36;
        setFg(status, C.dim);
        try { app.scheduleTask("try { $.global.Mokit._cleanLater(); } catch (e) {}", 2500, false); } catch (eCl) {}
        if ($.global.MOKIT_SOURCE === "cache") last = { m: "(!) Offline copy v" + VERSION + " — couldn't reach the update source. Check the internet / network and reopen MOKIT · 오프라인 사본: 연결 확인 후 MOKIT을 다시 여세요", k: "warn" };
        else {
            var flushed = flushReports();
            if (flushed) last = { m: "✓ " + flushed + " saved report" + (flushed === 1 ? "" : "s") + " sent to " + HUB, k: "ok" };
        }
        if (isAdminMac()) { // the hub Mac: how many reports arrived since you last opened MOKIT
            try {
                try { app.scheduleTask("try { $.global.Mokit._syncCloudLater(); } catch (e) {}", 4000, false); } catch (eS) {}

                var rf = reportsFolder(), seen = parseFloat(loadS("reports_seen", "0")) || 0, nNew = 0;
                if (rf) { var rl = rf.getFiles("*.txt"); for (var ri = 0; ri < rl.length; ri++) if (rl[ri].modified && rl[ri].modified.getTime() > seen) nNew++; }
                if (nNew) last = { m: "(!) " + nNew + " new report" + (nNew === 1 ? "" : "s") + " — report button › Open Reports folder", k: "warn" };
                saveS("reports_seen", new Date().getTime());
            } catch (eR) {}
        }
        showStatus(last.m, last.k);

        // ---------- ANCHOR · TEXT ----------
        var cA = card("ANCHOR  ·  TEXT  ·  SCALE", "anchor");
        var rA = cA.add("group");
        rA.orientation = "row"; rA.alignChildren = ["left", "top"]; rA.spacing = 8;
        var grid = rA.add("group");
        grid.orientation = "column"; grid.spacing = 3;
        var codes = [["TL", "T", "TR"], ["L", "C", "R"], ["BL", "B", "BR"]];
        function anchorBtn(parent, code) {
            makeBtn(parent, {
                w: 28, h: 24, icon: IC.anchor(code),
                hint: "Anchor → " + ANCHOR_NAMES[code] + " (layer stays in place)",
                tip: "Move anchor to " + ANCHOR_NAMES[code] + "\n앵커를 " + ANCHOR_KO[code] + "(으)로 이동 — 화면상 위치는 그대로",
                onClick: function () { API.anchor(code); }
            });
        }
        for (var r = 0; r < 3; r++) {
            var gr = grid.add("group");
            gr.orientation = "row"; gr.spacing = 3;
            for (var c = 0; c < 3; c++) anchorBtn(gr, codes[r][c]);
        }
        var tcol = rA.add("group");
        tcol.orientation = "column"; tcol.alignChildren = ["fill", "top"]; tcol.alignment = ["fill", "top"]; tcol.spacing = 4;
        makeBtn(tcol, {
            w: 80, h: 26, fill: true, icon: IC.text, label: "Text Fix",
            hint: "Text Fix: editable text · scale 100% · centered · same position",
            tip: "Text Fix\n• Photoshop text → editable text\n• Same visual size, scale reset to 100%\n• Anchor to center, position stays exactly where it was\n\nPSD 텍스트 → 편집 가능 텍스트, 보이는 크기·위치 그대로 스케일 100% + 중앙 앵커",
            onClick: function () { API.text(); }
        });
        makeBtn(tcol, {
            w: 80, h: 26, fill: true, icon: IC.scale100, label: "100% · 0°",
            hint: "Scale → 100%, Rotation → 0° with the same look (shape; text: scale only)",
            tip: "100% · 0°\nBakes the layer's scale (e.g. 130%) and rotation (e.g. 15°) into the content,\nthen sets Scale to 100% and Rotation to 0° — same look, same position.\n• Shape: paths, sizes, stroke width, dashes; rotation goes into the path points (group rotations stay)\n• Text: font size etc. (rotation stays — text can't hold rotation inside)\n• Masks follow too · anchor is not centered\nNot for footage / images / precomps. Effects & layer styles keep their pixel sizes.\n\n보이는 모습·위치는 그대로, 스케일 100% + 회전 0°로 (셰이프 · 텍스트는 스케일만)",
            onClick: function () { API.bakeScale(); }
        });
        var cap = tcol.add("statictext", undefined, "Text Fix: PSD → editable, centered", { multiline: true });
        cap.graphics.font = FONT_S; setFg(cap, C.dim); cap.preferredSize.height = 26;

        // ---------- KEYFRAME INFLUENCE ----------
        var cI = card("KEYFRAME INFLUENCE  ·  selected keys", "influence");
        var rI = row(cI);
        var infV = parseFloat(loadS("inf", "75"));
        if (isNaN(infV)) infV = 75;
        var sl = rI.add("slider", undefined, infV, 0, 100);
        sl.alignment = ["fill", "center"];
        var etI = rI.add("edittext", undefined, String(infV));
        etI.characters = 3; etI.alignment = ["right", "center"];
        dimText(rI, "%");
        var chips = [];
        function infVal() { var v = parseFloat(etI.text); return isNaN(v) ? Math.round(sl.value) : clamp(v, 0, 100); }
        function setInf(v, save) {
            v = clamp(Math.round(v), 0, 100);
            etI.text = String(v); sl.value = v;
            if (save) { saveS("inf", v); repaint(chips); }
        }
        sl.onChanging = function () { etI.text = String(Math.round(this.value)); };
        sl.onChange = function () { setInf(this.value, true); };
        etI.onChange = function () { var v = parseFloat(this.text); setInf(isNaN(v) ? sl.value : v, true); };
        etI.addEventListener("keydown", function (k) {
            var d = k.keyName === "Up" ? 1 : (k.keyName === "Down" ? -1 : 0);
            if (!d) return;
            setInf(infVal() + d * (k.shiftKey ? 10 : 1), true); k.preventDefault();
        });
        var rIp = row(cI, true);
        var PRESETS = [0, 33, 50, 75, 100];
        function chipBtn(v) {
            chips.push(makeBtn(rIp, {
                w: 30, h: 20, fill: true, small: true, label: String(v),
                isOn: function () { return infVal() === v; },
                hint: "Set influence to " + v + "%",
                tip: "Set influence to " + v + "%\n영향력 값을 " + v + "%로 설정",
                onClick: function () { setInf(v, true); }
            }));
        }
        for (var pi = 0; pi < PRESETS.length; pi++) chipBtn(PRESETS[pi]);
        var rI2 = row(cI, true);
        makeBtn(rI2, {
            w: 60, h: 28, fill: true, icon: IC.ease("in"), label: "In",
            hint: "Ease In: set incoming influence (arrival side)",
            tip: "Ease In — incoming influence (arriving into the key)\n들어오는(도착) 쪽 영향력 적용",
            onClick: function () { API.influence(infVal(), "in"); }
        });
        makeBtn(rI2, {
            w: 60, h: 28, fill: true, icon: IC.ease("out"), label: "Out",
            hint: "Ease Out: set outgoing influence (departure side)",
            tip: "Ease Out — outgoing influence (leaving the key)\n나가는(출발) 쪽 영향력 적용",
            onClick: function () { API.influence(infVal(), "out"); }
        });
        makeBtn(rI2, {
            w: 60, h: 28, fill: true, icon: IC.ease("both"), label: "Both",
            hint: "Ease Both: set in + out influence",
            tip: "Ease Both — in + out influence\n양쪽 모두 적용 (이지이즈)",
            onClick: function () { API.influence(infVal(), "both"); }
        });
        makeBtn(rI2, {
            w: 60, h: 28, fill: true, label: "Flow",
            hint: "No stop at the selected keys: speed in = speed out (keeps a linear part flowing into the next move)",
            tip: "Flow — the motion passes through the selected keys without stopping\n" +
                 "Speed going in = speed going out, so there's no dip to 0 at the key (Continuous).\n" +
                 "• Linear before the key → that speed carries on into the next move\n" +
                 "• Linear after the key → matches that speed\n" +
                 "• otherwise → the average speed between the neighbouring keys\n" +
                 "Two selected keys side by side: the stretch between them runs at one steady speed (a straight line in the graph).\n" +
                 "Influence stays as you set it.\n\n" +
                 "선택한 키에서 멈추지 않게: 들어오는 속도 = 나가는 속도\n앞이 Linear면 그 속도를 이어서, 아니면 앞뒤 평균 속도로 부드럽게 통과\n키 두 개를 나란히 선택하면 그 사이는 일정한 속도로 (그래프가 직선)",
            onClick: function () { API.flow(); }
        });

        // ---------- LAYER TIMING ----------
        var cT = card("TIMING  ·  layers or selected keys  ·  from top layer", "timing");
        var rT = row(cT);
        dimText(rT, "Gap");
        var etGap = numField(rT, "tGap", "10", 3, 0, 100000, "Gap in frames between groups\n그룹 사이 간격 (프레임)");
        dimText(rT, "f");
        dimText(rT, "   Every");
        var etEvery = numField(rT, "tEvery", "1", 3, 1, 9999, "How many layers move together per step\n몇 개 레이어씩 묶어서 함께 밀지");
        dimText(rT, "layers");
        var rT2 = row(cT, true);
        function stagger(order) { API.offset(order, etGap.read(), Math.round(etEvery.read())); }
        makeBtn(rT2, {
            w: 46, h: 40, fill: true, stack: true, icon: IC.bars([0, 3, 6, 9]), label: "Down",
            hint: "Stagger top → bottom by Gap (moves selected keys if any, else layers)",
            tip: "Stagger Down — starts where the top selected layer starts; then every N layers shift by Gap\nKeyframes selected → the keys move instead of the layers:\n  several layers → by layer · one layer → by property · one property → each key by Gap\n\n선택한 맨 위 레이어 위치부터 아래로 간격만큼 밀기\n키프레임을 선택했으면 레이어 대신 키프레임이 정렬됨",
            onClick: function () { stagger("asc"); }
        });
        makeBtn(rT2, {
            w: 46, h: 40, fill: true, stack: true, icon: IC.bars([9, 6, 3, 0]), label: "Up",
            hint: "Stagger bottom → top by Gap (moves selected keys if any, else layers)",
            tip: "Stagger Up — starts where the bottom selected layer starts, then upward by Gap\nKeyframes selected → the keys move instead of the layers\n\n선택한 맨 아래 레이어 위치부터 위로 간격만큼 밀기\n키프레임을 선택했으면 키프레임이 정렬됨",
            onClick: function () { stagger("desc"); }
        });
        makeBtn(rT2, {
            w: 46, h: 40, fill: true, stack: true, icon: IC.bars([1, 1, 1, 1], true), label: "Align",
            hint: "Pull selected layers (or keys) to the current time (timeline bar)",
            tip: "Align — pull everything to the current time (timeline bar)\nLayers: every selected layer starts at the CTI\nKeyframes: the selected keys move as a block so the first one sits on the CTI (spacing kept)\n\n선택한 레이어·키프레임을 타임라인 바 위치로 당김 (키프레임 간격은 유지)",
            onClick: function () { API.align(); }
        });
        makeBtn(rT2, {
            w: 46, h: 40, fill: true, stack: true, icon: IC.bars([5, 0, 8, 2]), label: "Random",
            hint: "Random order, spaced by Gap (selected keys if any, else layers)",
            tip: "Random — shuffled order, using Gap + Every\nKeyframes selected → the keys are shuffled instead of the layers\n\n무작위 순서로 섞고 간격·묶음 값 그대로 적용 (키프레임 선택 시 키프레임)",
            onClick: function () { API.random(etGap.read(), Math.round(etEvery.read())); }
        });

        // ---------- EXPRESSION ----------
        var cE = card("EXPRESSION  ·  selected properties", "expr");
        function altDown() { try { return ScriptUI.environment.keyboardState.altKey; } catch (e) { return false; } }
        var rE1 = row(cE, true);
        dimText(rE1, "LOOP", 34);
        var LOOPS = [["cycle", "Cycle", "repeats the keys from the start", "처음부터 반복"],
                     ["pingpong", "Ping", "plays forward, then backward", "앞→뒤→앞 왕복"],
                     ["offset", "Offset", "repeats and keeps adding the change", "반복하면서 값이 계속 누적"],
                     ["continue", "Cont.", "keeps going at the last speed", "마지막 속도로 계속 진행"]];
        function loopBtn(l) {
            makeBtn(rE1, {
                w: 40, h: 22, fill: true, small: true, label: l[1],
                hint: "loopOut \"" + l[0] + "\" — " + l[2] + "   ·   Alt+click: loopIn",
                tip: "loopOut(type = \"" + l[0] + "\"" + (l[0] === "continue" ? "" : ", numKeyframes = 0") + ")\n" + l[2] + "\nAlt+click: loopIn (loops before the first key)\nNothing selected but layers → every property with 2+ keys\n\n" + l[3] + " · Alt+클릭: loopIn · 속성 선택 없이 레이어만 선택하면 키프레임 있는 속성 전부",
                onClick: function () { API.loop(l[0], altDown()); }
            });
        }
        for (var li = 0; li < LOOPS.length; li++) loopBtn(LOOPS[li]);
        var rE2 = row(cE, true);
        makeBtn(rE2, {
            w: 90, h: 26, fill: true, icon: IC.overshoot, label: "Overshoot",
            hint: "Springy settle after each keyframe — Bounce % / Hz / Settle frames / Floor below",
            tip: "Overshoot — after each keyframe the value springs and settles\nBounce %: how much of the arriving speed carries past the key (100 = same speed)\nHz: bounces per second · Settle: frames until it has calmed down\nFloor ON: it bounces back off the end value like a ball off the floor (never past it) · OFF: swings past and back\nLive ON: sliders + a Floor checkbox on the layer — tune while it plays\nOld Elastic Controller → Bounce % ≈ Amplitude × 0.63 · Hz = Frequency ÷ 100 · Settle s ≈ 84.7 ÷ Decay\n\n키에서 튕기며 안착 · Bounce %: 도착 속도의 몇 %로 튕기나 · Hz: 초당 튕김 · Settle: 멈출 때까지 프레임\nFloor 켜면 바닥에 맞고 튕기듯 (목표값을 넘지 않음) / 끄면 넘어갔다 돌아옴",
            onClick: function () { API.overshoot(etOB.read(), etOS.read(), etOD.read(), API.overshootLive, API.overshootFloor); }
        });
        var etWF, etWA, etWS, etOB, etOS, etOD;
        makeBtn(rE2, {
            w: 90, h: 26, fill: true, icon: IC.wiggle, label: "Wiggle",
            hint: "wiggle(Freq, Amp) on the selected properties · Fade: slows to a stop from the timeline bar",
            tip: "Wiggle — random shake: wiggle(Freq, Amp)\nFreq = times per second, Amp = how far\nFade ON: a \"Wiggle <property>\" slider is added to the layer and keyed\nAmp at the timeline bar → 0 after the Fade frames (eased), so the shake slows to a stop.\nDrag those keys to change when it stops.\n\n무작위 흔들림 (Freq: 초당 횟수, Amp: 크기)\nFade 켜면 타임라인 바부터 Fade 프레임 동안 천천히 멈춤 (슬라이더 키로 조절)",
            onClick: function () { API.wiggle(etWF.read(), etWA.read(), API.wiggleFade ? etWS.read() : 0, API.wiggleAxes); }
        });
        // overshoot settings
        var rEo = row(cE);
        etOB = numField(rEo, "osBounce2", "60", 3, 0, 300, "Bounce %: how much of the arriving speed carries past the key (default 60, 100 = same speed)\n도착 속도의 몇 %로 튕기나 (기본 60)");
        dimText(rEo, "%");
        etOS = numField(rEo, "osSpeed2", "2", 2, 0.1, 50, "Speed: bounces per second (default 2)\n초당 튕김 횟수 (기본 2)");
        dimText(rEo, "Hz");
        etOD = numField(rEo, "osSettle2", "45", 3, 1, 1000, "Settle: frames until the bounce has died down (default 45)\n튕김이 멈출 때까지 프레임 (기본 45)");
        dimText(rEo, "f");
        API.overshootFloor = loadS("osFloor", "false") === "true";
        var floorBtn = makeBtn(rEo, {
            w: 38, h: 20, small: true, label: "Floor",
            isOn: function () { return API.overshootFloor; },
            hint: "ON: bounces off the end value like a ball off the floor · OFF: swings past it and back",
            tip: "Floor (default OFF)\nON: like a ball hitting the floor — it bounces back from the end value and never goes past it\nOFF: elastic — swings past the end value and back\n\n켜면 바닥이 있는 느낌 (목표값에 맞고 튕김) / 끄면 바닥 없이 넘어갔다 돌아옴",
            onClick: function () { API.overshootFloor = !API.overshootFloor; saveS("osFloor", API.overshootFloor); repaint([floorBtn]); }
        });
        API.overshootLive = loadS("osLive", "true") === "true";
        var liveBtn = makeBtn(rEo, {
            w: 34, h: 20, small: true, label: "Live",
            isOn: function () { return API.overshootLive; },
            hint: "ON: sliders on the layer to tune while playing · OFF: values written into the expression",
            tip: "Live (default ON)\nON: Overshoot Bounce % / Speed (Hz) / Settle (f) sliders and a Floor checkbox are added to the layer (one set per layer)\n— change them while it plays. OFF: the numbers go straight into the expression.\n\n켜면 레이어에 슬라이더·Floor 체크박스가 생겨 재생하며 조절 / 끄면 익스프레션에 숫자로",
            onClick: function () { API.overshootLive = !API.overshootLive; saveS("osLive", API.overshootLive); repaint([liveBtn]); }
        });
        var rE3 = row(cE);
        dimText(rE3, "Freq");
        etWF = numField(rE3, "wigF", "2", 2, 0, 1000, "Wiggle frequency (times per second)\n위글 빈도 (초당 횟수)");
        dimText(rE3, "Amp");
        etWA = numField(rE3, "wigA", "30", 3, 0, 100000, "Wiggle amount (px, degrees, % …)\n위글 크기");
        dimText(rE3, "  ");
        makeBtn(rE3, {
            w: 46, h: 20, small: true, label: "On/Off",
            hint: "Turn the expressions on the selection on or off",
            tip: "Turn expressions on / off (selected properties, or every expression on the selected layers)\n익스프레션 켜기/끄기",
            onClick: function () { API.exprTool("toggle"); }
        });
        makeBtn(rE3, {
            w: 40, h: 20, small: true, label: "Clear",
            hint: "Remove the expressions on the selection",
            tip: "Clear expressions (selected properties, or every expression on the selected layers)\n익스프레션 지우기",
            onClick: function () { API.exprTool("clear"); }
        });
        var rE4 = row(cE);
        API.wiggleFade = loadS("wigFade", "true") === "true";
        var fadeBtn = makeBtn(rE4, {
            w: 44, h: 20, small: true, label: "Fade",
            isOn: function () { return API.wiggleFade; },
            hint: "Wiggle slows to a stop (keyed slider) — default ON",
            tip: "Fade (default ON)\nWiggle gets a strength slider keyed Amp → 0, starting at the timeline bar.\nOFF: plain wiggle(Freq, Amp) that never stops.\n\n켜면 위글이 천천히 멈춤 / 끄면 계속 흔들림",
            onClick: function () { API.wiggleFade = !API.wiggleFade; saveS("wigFade", API.wiggleFade); repaint([fadeBtn]); }
        });
        dimText(rE4, "over");
        etWS = numField(rE4, "wigStop", "30", 3, 1, 100000, "Frames to slow down to a stop (from the timeline bar)\n멈추기까지 걸리는 프레임 (타임라인 바부터)");
        dimText(rE4, "f   ");
        API.wiggleAxes = {
            x: loadS("wigAxX", "true") === "true",
            y: loadS("wigAxY", "true") === "true",
            z: loadS("wigAxZ", "false") === "true"
        };
        var axBtns = [];
        function axisBtn(k, label, ko) {
            axBtns.push(makeBtn(rE4, {
                w: 22, h: 20, small: true, label: label,
                isOn: function () { return API.wiggleAxes[k]; },
                hint: "Wiggle on " + label + " — " + (k === "z" ? "default OFF" : "default ON") + " (position / scale / anchor)",
                tip: "Axis " + label + " on / off — with or without Fade\nOn position, scale and anchor only the axes that are ON shake; the others keep their value.\nDefault: X and Y ON, Z OFF. One-value properties (rotation, opacity…) aren't affected.\n\n" + ko + "축 흔들기 켜기/끄기 · 기본: X·Y 켜짐, Z 꺼짐",
                onClick: function () { API.wiggleAxes[k] = !API.wiggleAxes[k]; saveS("wigAx" + label, API.wiggleAxes[k]); repaint(axBtns); }
            }));
        }
        axisBtn("x", "X", "X"); axisBtn("y", "Y", "Y"); axisBtn("z", "Z", "Z");

        // typing (text layers)
        var rE5 = row(cE);
        var etTF;
        API.typingJamo = loadS("typJamo", "true") === "true";
        makeBtn(rE5, {
            w: 60, h: 22, small: true, label: "Typing",
            hint: "Types the selected text in, one step per Source Text keyframe, from the timeline bar",
            tip: "Typing — selected TEXT layers get one Source Text keyframe per step, starting at the timeline bar\n(or where the layer begins if the bar isn't on it): \"도시\" → ㄷ · 도 · 도ㅅ · 도시 (spaces don't get a key of their own).\nMove, delete or edit the keys in the timeline. Typing again re-types the full text.\nCursor: a separate \"… cursor\" shape layer — width / height px, colour, blink frames, gap, Y offset in its Effect Controls\n(hide or delete it if you don't want one).\nAlt-click: keep the keys, only re-measure the cursor (after editing key texts, font or size).\n\n한 단계마다 Source Text 키프레임 (타임라인 바부터): 도시 → ㄷ · 도 · 도ㅅ · 도시\n키는 타임라인에서 옮기거나 고칠 수 있어요 · 커서는 따로 생기는 '… cursor' 레이어의 Effect Controls에서 픽셀 크기·색·깜빡임\nAlt-클릭: 키는 그대로, 커서 위치만 다시 재기 (키 내용·글꼴 바꾼 뒤)",
            onClick: function () { API.typing(etTF.read(), API.typingJamo, ScriptUI.environment.keyboardState.altKey); }
        });
        etTF = numField(rE5, "typF", "2", 3, 0.1, 1000, "Typing: frames between keys (default 2)\n키 간격 프레임 (기본 2) — 클수록 느리게");
        dimText(rE5, "f/step");
        var typBtns = [];
        typBtns.push(makeBtn(rE5, {
            w: 40, h: 20, small: true, label: "Jamo",
            isOn: function () { return API.typingJamo; },
            hint: "Korean builds letter by letter like a keyboard: ㄷ → 도 → 도ㅅ → 도시 (default ON)",
            tip: "Jamo (default ON)\nON: 도시 → ㄷ · 도 · 도ㅅ · 도시 — one key per step.\nOFF: whole syllables: 도 · 도시.\n\n켜면 자판 치듯 자모 단위로 / 끄면 글자 단위로",
            onClick: function () { API.typingJamo = !API.typingJamo; saveS("typJamo", API.typingJamo); repaint(typBtns); }
        }));

        // ---------- ARRANGE BY VALUE ----------
        var cD = card("ARRANGE BY VALUE", "arrange");
        var rP = row(cD, true);
        var propIdx = parseInt(loadS("prop", "0"), 10);
        if (isNaN(propIdx) || propIdx < 0 || propIdx >= PROP_KEYS.length) propIdx = 0;
        var propBtns = [];
        function propBtn(i) {
            propBtns.push(makeBtn(rP, {
                w: 30, h: 22, fill: true, small: true, label: PROP_SHORT[i],
                isOn: function () { return propIdx === i; },
                hint: "Property: " + PROP_FULL[i],
                tip: "Use " + PROP_FULL[i] + "\n기준 속성: " + PROP_KO[i],
                onClick: function () { propIdx = i; saveS("prop", i); repaint(propBtns); }
            }));
        }
        for (var k = 0; k < PROP_KEYS.length; k++) propBtn(k);
        function curKey() { return PROP_KEYS[propIdx]; }

        // order: one switch for both Spread and Sort
        var arrOrder = loadS("arrOrder", "asc") === "desc" ? "desc" : "asc";
        var arrBase = loadS("arrBase", "small") === "large" ? "large" : "small";
        var useStep = loadS("useStep", "false") === "true";
        var etStep, ordBtns = [], baseBtns = [];
        var rOrd = row(cD, true);
        dimText(rOrd, "ORDER", 44);
        function ordBtn(id, label, icon, ko, en) {
            ordBtns.push(makeBtn(rOrd, {
                w: 70, h: 24, fill: true, small: true, icon: icon, label: label,
                isOn: function () { return arrOrder === id; },
                hint: en, tip: en + "\n" + ko + "\nUsed by Spread and Sort below.",
                onClick: function () { arrOrder = id; saveS("arrOrder", id); repaint(ordBtns); }
            }));
        }
        ordBtn("asc", "Ascending", IC.vbars([4, 7, 10, 13]), "오름차순: 위 레이어부터 작은 값 → 큰 값", "Ascending: top layer smallest → bottom layer largest");
        ordBtn("desc", "Descending", IC.vbars([13, 10, 7, 4]), "내림차순: 위 레이어부터 큰 값 → 작은 값", "Descending: top layer largest → bottom layer smallest");

        var rS = row(cD, true);
        dimText(rS, "SPREAD", 44);
        makeBtn(rS, {
            w: 140, h: 28, fill: true, icon: IC.vbars([4, 7, 10, 13]), label: "Spread values",
            hint: "Even values between the smallest and largest, in the ORDER above (or a fixed step from the Base)",
            tip: "Spread — gives the selected layers evenly spaced values of the chosen property, in the ORDER above\n" +
                 "(the layers stay where they are in the stack; only the values change).\n" +
                 "Fixed step OFF: from the smallest to the largest value they have now.\n" +
                 "Fixed step ON: this gap per layer, starting from the Base — Small: the smallest value stays, the rest go up;\n" +
                 "Large: the largest value stays, the rest go down.\n\n" +
                 "선택한 레이어의 값을 위 ORDER 순서로 고르게 분배 (레이어 순서는 그대로)\n" +
                 "Fixed step 켜면 Base 값부터 간격씩 — Small: 가장 작은 값 기준으로 커짐 / Large: 가장 큰 값 기준으로 작아짐",
            onClick: function () { API.distribute(curKey(), arrOrder, useStep ? etStep.read() : null, arrBase); }
        });
        var rS2 = row(cD);
        dimText(rS2, "", 44);
        var stepBtn = makeBtn(rS2, {
            w: 64, h: 20, small: true, label: "Fixed step",
            isOn: function () { return useStep; },
            hint: "ON: this gap per layer from the Base value, instead of smallest → largest",
            tip: "Fixed step — a set gap between layers (e.g. 15° each), counted from the Base value\n켜면 최솟값~최댓값 대신 Base 값부터 이 간격씩",
            onClick: function () { useStep = !useStep; saveS("useStep", useStep); repaint([stepBtn]); }
        });
        etStep = numField(rS2, "dstep", "15", 4, 0, 1000000, "Gap per layer when Fixed step is on\n고정 간격 값");
        dimText(rS2, "Base");
        function baseBtn(id, label, en, ko) {
            baseBtns.push(makeBtn(rS2, {
                w: 40, h: 20, small: true, label: label,
                isOn: function () { return arrBase === id; },
                hint: en, tip: en + "\n" + ko,
                onClick: function () { arrBase = id; saveS("arrBase", id); repaint(baseBtns); }
            }));
        }
        baseBtn("small", "Small", "Base Small: the smallest value stays, the others go up by the step", "가장 작은 값을 기준으로 고정, 나머지가 간격씩 커짐");
        baseBtn("large", "Large", "Base Large: the largest value stays, the others go down by the step", "가장 큰 값을 기준으로 고정, 나머지가 간격씩 작아짐");

        var rO = row(cD, true);
        dimText(rO, "STACK", 44);
        makeBtn(rO, {
            w: 70, h: 28, fill: true, icon: IC.hbars([5, 8, 11]), label: "Sort",
            hint: "Reorder the selected layers by the property, in the ORDER above",
            tip: "Sort — reorders the selected layers in the stack by the chosen property, in the ORDER above\n" +
                 "Ascending: smallest value on top · Descending: largest value on top (the values don't change)\n\n" +
                 "선택한 레이어의 위아래 순서를 값 기준으로 정렬 — 오름차순: 작은 값이 위 / 내림차순: 큰 값이 위",
            onClick: function () { API.sort(curKey(), arrOrder); }
        });
        makeBtn(rO, {
            w: 70, h: 28, fill: true, icon: IC.reverse, label: "Reverse",
            hint: "Flip the stack order of the selected layers",
            tip: "Reverse Order — flips the top-to-bottom order of the selected layers\n(they stay in their own slots; layers in between don't move)\n\n선택한 레이어의 위아래 순서를 반대로",
            onClick: function () { API.reverseOrder(); }
        });

        // ---------- SHAPE ----------
        var cS = card("SPLIT / MERGE  ·  shape · text", "shape");
        var rS1 = row(cS, true);
        makeBtn(rS1, {
            w: 90, h: 28, fill: true, icon: IC.split, label: "Split",
            hint: "One shape layer per group / path · same look, same position",
            tip: "Split\nShape layers: each group or path becomes its own shape layer (fills / strokes outside the groups kept on every piece;\na single top group, e.g. an Illustrator import, is opened).\nText layers: one layer per word / line / letter (Text by, below) — every piece stays exactly where it was\n(any alignment, any line), fonts and sizes kept. Not for paragraph box text or typed (keyed) text.\n\n셰이프: 그룹·패스별 레이어 / 텍스트: 단어·줄·글자별 레이어 — 화면 위치 그대로",
            onClick: function () {
                var c = app.project ? app.project.activeItem : null, anyText = false, anyShape = false;
                try { var sl = c.selectedLayers; for (var q = 0; q < sl.length; q++) { if (sl[q] instanceof TextLayer) anyText = true; else if (sl[q] instanceof ShapeLayer) anyShape = true; } } catch (eS) {}
                if (anyText && !anyShape) API.splitText(API.splitTextUnit);
                else API.splitShapes();
            }
        });
        makeBtn(rS1, {
            w: 90, h: 28, fill: true, icon: IC.merge, label: "Merge",
            hint: "Shape layers → one shape layer (one group each) · text layers → one text layer",
            tip: "Merge\nText layers: one text layer, read in order (lines top → bottom, left → right) — the first piece stays exactly in place,\na space where there was a gap, a new line where the line drops; each piece keeps its font / size / color (AE 24.3+).\nThe top-left piece's keys / effects / animators are kept.\n\nShape layers:\n• Selected shape layers become one shape layer, one group per layer (named after the layer)\n• Each layer's position / scale / rotation / opacity (with keyframes) moves onto its group's transform\n• Stacking order is kept (top layer = first group)\n• Name: the layer names joined top to bottom (A + B → AB)\n• The merged layer's Position keeps the originals' style: separate X / Y if they used it (mixed → separate)\n• Not merged: effects, masks, layer styles, blending modes. Gradient colors may not copy\n\n텍스트: 하나의 텍스트 레이어로 (읽는 순서대로, 글꼴·크기·색 유지) / 셰이프: 여러 셰이프 레이어를 하나로 합침 (레이어마다 그룹 하나, 모양·위치 그대로)\n이름: 위에서부터 레이어 이름을 이어 붙임 (A + B → AB)\n포지션 방식 유지: 원본이 X/Y 분리면 분리, 섞여 있으면 분리",
            onClick: function () {
                var c = app.project ? app.project.activeItem : null, anyText = false, anyShape = false;
                try { var sl = c.selectedLayers; for (var q = 0; q < sl.length; q++) { if (sl[q] instanceof TextLayer) anyText = true; else if (sl[q] instanceof ShapeLayer) anyShape = true; } } catch (eS) {}
                if (anyText && !anyShape) API.mergeText();
                else API.mergeShapes();
            }
        });
        var rS2 = row(cS);
        API.splitShapesCenter = loadS("splitCenter", "true") === "true";
        API.splitShapesKeep = loadS("splitKeep", "false") === "true";
        var scBtn = makeBtn(rS2, {
            w: 84, h: 20, small: true, label: "Center anchor",
            isOn: function () { return API.splitShapesCenter; },
            hint: "Put each piece's anchor at its own center",
            tip: "Center anchor (default ON)\n각 조각의 앵커를 조각 중앙으로",
            onClick: function () { API.splitShapesCenter = !API.splitShapesCenter; saveS("splitCenter", API.splitShapesCenter); repaint([scBtn]); }
        });
        var skBtn = makeBtn(rS2, {
            w: 84, h: 20, small: true, label: "Keep original",
            isOn: function () { return API.splitShapesKeep; },
            hint: "Keep the original layer (hidden) instead of deleting it",
            tip: "Keep original (default OFF)\nON: the original stays, switched off · OFF: the original is deleted (Undo brings it back)\n원본 레이어를 숨긴 채 남김 / 끄면 삭제",
            onClick: function () { API.splitShapesKeep = !API.splitShapesKeep; saveS("splitKeep", API.splitShapesKeep); repaint([skBtn]); }
        });
        var rS3 = row(cS);
        dimText(rS3, "Text by");
        API.splitTextUnit = loadS("splitTextUnit", "words");
        var stBtns = [];
        function stUnit(id, label, w, ko) {
            stBtns.push(makeBtn(rS3, {
                w: w, h: 20, small: true, label: label,
                isOn: function () { return API.splitTextUnit === id; },
                hint: "Split text into " + id + " (each stays in place)",
                tip: "Split text by " + id + "\n" + ko,
                onClick: function () { API.splitTextUnit = id; saveS("splitTextUnit", id); repaint(stBtns); }
            }));
        }
        stUnit("words", "Words", 48, "띄어쓰기 단위로 나눔 (기본)");
        stUnit("lines", "Lines", 44, "줄 단위로 나눔");
        stUnit("letters", "Letters", 52, "글자 하나씩 나눔");

        // ---------- REVEAL ----------
        var cR = card("REVEAL  ·  precomp · layer · mask", "reveal");
        var rR = row(cR);
        dimText(rR, "Length");
        var etRF = numField(rR, "rvFrames", "20", 3, 1, 100000, "Slide duration in frames\n등장 길이 (프레임)");
        dimText(rR, "f");
        dimText(rR, "   Ease In");
        var etRI = numField(rR, "rvInf", "100", 3, 0, 100, "Incoming influence on the end key\n도착 키프레임의 In 영향력");
        dimText(rR, "%");
        var rRp = row(cR);
        var revealMode = "precomp"; // always starts on Precomp when the panel opens (another choice lasts only for this session)
        var rvBtns = [];
        function rvMode(id, label, w, hint, tip) {
            rvBtns.push(makeBtn(rRp, {
                w: w, h: 20, small: true, label: label,
                isOn: function () { return revealMode === id; },
                hint: hint, tip: tip,
                onClick: function () { revealMode = id; repaint(rvBtns); }
            }));
        }
        rvMode("precomp", "Precomp", 62, "Precompose each layer, it slides in inside its own frame (default)",
            "Precomp (default — always selected when the panel opens)\nEach layer is precomposed and slides in inside its own precomp frame.\n\n레이어마다 프리컴프 후, 프리컴프 프레임 안에서 밀려 들어옴");
        rvMode("layer", "Layer", 48, "No precomp: every selected layer slides in on its own from outside the comp · Alt-click a direction: all follow the largest",
            "Layer — in place, no precomp\nEvery selected layer slides in on its own, from just outside the comp frame.\nAlt-click a direction: grouped — the largest one comes in and the others are parented to it\n(e.g. a monitor and what's on its screen).\n\n프리컴프 없이: 선택한 레이어가 각자 컴프 밖에서 들어옴\n방향 버튼 Alt-클릭: 가장 큰 레이어에 나머지를 부모 연결해 함께");
        rvMode("mask", "Mask", 46, "Like Precomp but without one: the layer slides in through a fixed mask the size of its content",
            "Mask — the Precomp look, no precomp\nA rectangle mask the size of the content (strokes included, whole life) stays still on screen\nand the layer slides in through it. After the slide the mask moves with the layer again.\nMask \"MOKIT Reveal\" (expression) · other masks on the layer: added as Intersect · reveal again to replace it.\nMoving the layer in time (e.g. Timing) is fine; if you move only the slide's keys, reveal again.\nSplit a text into parts? Select the parts and reveal again: each gets a mask of its own size.\n\n프리컴프 없이 프리컴프처럼: 내용 크기의 마스크는 제자리, 레이어가 그 안으로 밀려 들어옴");

        var rR2 = row(cR, true);
        function revealBtn(dir, label, ko) {
            makeBtn(rR2, {
                w: 46, h: 40, fill: true, stack: true, icon: IC.reveal(dir), label: label,
                hint: "Reveal from " + label.toLowerCase() + " at current time",
                tip: "Reveal from " + label + " — how depends on the mode above:\n• Precomp: footage → precomp (leave attributes) = source size · text / shape → precomp sized to the vector,\n  transforms kept on the precomp layer; the content slides in, clipped by the precomp frame\n• Layer: each layer slides in from outside the comp (Alt-click: the others follow the largest)\n• Mask: like Precomp without a precomp — the layer slides in through a fixed mask\nLayer styles move onto the precomp layer when Styles out is on (PRECOMP card).\n\n" + ko + "에서 등장 — Precomp: 프리컴프 안에서 밀려옴 · Layer: 컴프 밖에서 들어옴 · Mask: 고정된 마스크 안으로 밀려옴",
                onClick: function () {
                    var m = revealMode === "precomp" ? false : revealMode;
                    if (m === "layer" && ScriptUI.environment.keyboardState.altKey) m = "layer-grouped";   // Alt: all follow the largest
                    API.reveal(dir, etRF.read(), etRI.read(), m);
                }
            });
        }
        revealBtn("left", "Left", "왼쪽");
        revealBtn("right", "Right", "오른쪽");
        revealBtn("top", "Top", "위");
        revealBtn("bottom", "Bottom", "아래");

        // ---------- PRECOMP ----------
        var cK = card("PRECOMP", "precomp");
        var rKp = row(cK);
        dimText(rKp, "Pad");
        var etPad = numField(rKp, "packPad", "0", 3, 0, 10000, "Extra margin around the comp (px)\n프리컴프 바깥 여백 (픽셀)");
        dimText(rKp, "px    ");
        API.stylesOut = loadS("stylesOut", "true") === "true";
        var stylesBtn = makeBtn(rKp, {
            w: 72, h: 20, small: true, label: "Styles out",
            isOn: function () { return API.stylesOut; },
            hint: "Layer styles move to the precomp layer (Reveal · Pack: the largest styled layer)",
            tip: "Styles out (default ON)\nLayer styles (shadow, stroke, glow…) move from the layer onto the new precomp layer.\nReveal: the layer's styles. Largest / Fit All: the styles of the largest layer that has styles\n(styles can't be merged, so other styled layers keep theirs inside).\nNote: uses Copy/Paste, so the clipboard is replaced.\n\n레이어 스타일을 프리컴프 바깥(프리컴프 레이어)으로 옮김 · Pack은 스타일이 있는 가장 큰 레이어의 스타일을 옮김",
            onClick: function () { API.stylesOut = !API.stylesOut; saveS("stylesOut", API.stylesOut); repaint([stylesBtn]); }
        });
        API.sepPos = loadS("sepPos", "true") === "true";
        var sepBtn = makeBtn(rKp, {
            w: 56, h: 20, small: true, label: "Sep XY",
            isOn: function () { return API.sepPos; },
            hint: "Precomp layer Position as separate X / Y (Reveal, Pack)",
            tip: "Sep XY (default ON)\nThe new precomp layer's Position uses Separate Dimensions (X Position / Y Position).\nApplies to Reveal (precomp mode) and Pack.\n\n새 프리컴프 레이어의 포지션을 X/Y 분리(Separate Dimensions)로 만듦",
            onClick: function () { API.sepPos = !API.sepPos; saveS("sepPos", API.sepPos); repaint([sepBtn]); }
        });
        var rKn = row(cK);
        dimText(rKn, "Name");
        dimText(rKn, "auto: meaningful layer name");
        API.askName = loadS("askName", "false") === "true";
        var askBtn = makeBtn(rKn, {
            w: 64, h: 20, small: true, label: "Ask name",
            isOn: function () { return API.askName; },
            hint: "Ask for the precomp name each time (the suggestion is pre-filled)",
            tip: "Precomp names for Largest / Bottom / Fit All (Reveal always keeps the layer's own name)\nAuto: picks the most meaningful name among the selected layers —\nskips \"Shape Layer 1\", \"box1\", \"bg\", \"Rectangle 2\"…; a text layer's words come first.\nAsk name ON: a box asks for the name each time, with that suggestion filled in.\n\n자동: 선택한 레이어 중 의미 있는 이름으로 (예: 자물쇠 + box1 → 자물쇠)\nAsk name 켜면 매번 이름을 물어봄 (추천 이름이 미리 들어 있음)",
            onClick: function () { API.askName = !API.askName; saveS("askName", API.askName); repaint([askBtn]); }
        });
        API.openNew = loadS("openNew", "false") === "true";
        var openNewBtn = makeBtn(rKn, {
            w: 64, h: 20, small: true, label: "Open new",
            isOn: function () { return API.openNew; },
            hint: "After precomposing, open the new precomp (OFF: stay in this comp)",
            tip: "Open new (default OFF)\nON: after Largest / Bottom / Fit All, the new precomp opens in the viewer (Reveal always stays in this comp)\nso you are inside it right away.\nOFF: you stay in the comp you were working in.\n\n켜면: Largest / Bottom / Fit All 뒤 새로 생긴 컴프 안으로 바로 들어감 (Reveal은 항상 지금 컴프에 머묾)\n끄면: 지금 작업하던 컴프에 그대로 있음",
            onClick: function () { API.openNew = !API.openNew; saveS("openNew", API.openNew); repaint([openNewBtn]); }
        });
        var rK = row(cK, true);
        makeBtn(rK, {
            w: 40, h: 40, fill: true, stack: true, icon: IC.pack, label: "Largest",
            hint: "Precompose selection · comp size = largest layer · positions kept",
            tip: "Pack into Largest\n• Finds the largest selected layer (on-screen size)\n• Precomposes all selected layers into one comp sized exactly to it\n• Every layer stays where it was; anything outside the largest layer is clipped\n\n가장 큰 레이어 하나의 크기로 프리컴프를 만들고, 나머지 레이어를 그 안의 정확한 위치에 배치 (밖은 잘림)\n\nOne layer only: its scale / rotation / position / keys stay on the precomp layer (3D stays outside, inside is 2D)\n레이어 하나만: 스케일·회전·위치·키는 바깥 프리컴프 레이어에 그대로 (3D는 바깥만 3D, 안은 2D)",
            onClick: function () { API.pack("largest", etPad.read()); }
        });
        makeBtn(rK, {
            w: 40, h: 40, fill: true, stack: true, icon: IC.packBottom, label: "Bottom",
            hint: "Precompose selection · comp size = the lowest selected layer in the timeline",
            tip: "Pack into Bottom layer\n• Uses the selected layer that sits lowest in the timeline (usually the background / frame)\n• Precomposes all selected layers into one comp sized exactly to it\n• Every layer stays where it was; anything outside that layer is clipped\n\n선택한 레이어 중 타임라인 맨 아래 레이어(보통 배경·틀) 크기로 프리컴프 (밖은 잘림)\n\nOne layer only: its scale / rotation / position / keys stay on the precomp layer (3D stays outside, inside is 2D)\n레이어 하나만: 스케일·회전·위치·키는 바깥 프리컴프 레이어에 그대로 (3D는 바깥만 3D, 안은 2D)",
            onClick: function () { API.pack("bottom", etPad.read()); }
        });
        makeBtn(rK, {
            w: 40, h: 40, fill: true, stack: true, icon: IC.packFit, label: "Fit All",
            hint: "Precompose selection · comp size = all selected layers together",
            tip: "Pack to Fit All\n• Precomposes all selected layers into one comp\n• Comp size = the box around every selected layer (+ Pad)\n• Nothing is clipped; every layer stays where it was\n\n선택한 레이어 전체를 감싸는 크기로 프리컴프 (예: 박스 2개 + 텍스트 2개 배지를 한 컴프로)\n\nOne layer only: its scale / rotation / position / keys stay on the precomp layer (3D stays outside, inside is 2D)\n레이어 하나만: 스케일·회전·위치·키는 바깥 프리컴프 레이어에 그대로 (3D는 바깥만 3D, 안은 2D)",
            onClick: function () { API.pack("fit", etPad.read()); }
        });
        var rK2 = row(cK, true);
        makeBtn(rK2, {
            w: 84, h: 26, fill: true, label: "Unpack",
            hint: "Break the selected precomp layers back into their layers — same look",
            tip: "Unpack — the opposite of Pack: the selected precomp layers are replaced by the layers inside them,\nin the same place, order and timing (precomp stretch included).\nKeep keys ON: everything still moves as before. The precomp layer's position / scale / rotation is merged into the layers\n(its Position keys are copied onto each one); opacity is multiplied in. No null — except when its scale / rotation is\nanimated, or the layers also have Position keys of their own: then a null carries it (you get a note).\nKeep keys OFF: a still picture of the timeline bar's frame — no null, no transform keys on any layer.\nNot carried over: the precomp layer's effects, masks, layer styles, blending mode (you get a note). Cameras / lights inside are left out.\n\n프리컴프 풀기: 안의 레이어를 같은 위치·순서·타이밍으로 꺼냄\nKeep keys 켜면 움직임 그대로 (바깥 위치 키는 각 레이어로 옮김, 널 없음), 끄면 현재 프레임 모습 그대로 멈춘 레이어로",
            onClick: function () { API.unpack(API.unpackKeep); }
        });
        API.unpackKeep = loadS("unpackKeep", "true") === "true";
        var ukBtn = makeBtn(rK2, {
            w: 70, h: 20, small: true, label: "Keep keys",
            isOn: function () { return API.unpackKeep; },
            hint: "ON: keyframes kept (moves as before) · OFF: no keys, frozen at the timeline bar",
            tip: "Keep keys (default ON)\nON: all keyframes kept — it moves exactly as before\nOFF: every transform key removed (outside and inside) — frozen as it looks at the timeline bar\n\n켜면 키프레임 유지 / 끄면 키 없이 현재 모습으로 고정",
            onClick: function () { API.unpackKeep = !API.unpackKeep; saveS("unpackKeep", API.unpackKeep); repaint([ukBtn]); }
        });

        // nothing switched on → say how to get sections back
        var anyShown = false;
        for (var si = 0; si < SECTIONS.length; si++) if (isShown(SECTIONS[si][0])) { anyShown = true; break; }
        if (!anyShown) {
            var none = content.add("statictext", undefined, "All sections are off.\nClick ⚙ at the top to choose what to show.\n\n모든 기능이 꺼져 있어요. 위의 ⚙를 눌러 켜 주세요.", { multiline: true });
            none.graphics.font = FONT_S; setFg(none, C.dim); none.preferredSize.height = 70;
        }

        // ---------- report a problem ----------
        function openReport() {
            var d = new Window("dialog", "MOKIT — Report a problem");
            d.orientation = "column"; d.alignChildren = ["fill", "top"]; d.margins = 16; d.spacing = 8;
            var hdr = d.add("statictext", undefined,
                "What happened? Which button, which layer, what you expected.\n" +
                "무슨 일이 있었나요? 어떤 버튼을 눌렀고, 어떤 레이어에서, 어떻게 되길 기대했는지 적어 주세요.\n" +
                "(현재 컴프 정보 · 선택 레이어 · 최근 작업 기록이 자동으로 함께 보내져요)", { multiline: true });
            hdr.preferredSize = [380, 50];
            var et = d.add("edittext", undefined, "", { multiline: true, scrolling: true, wantReturn: true });
            enablePaste(et, true);
            et.preferredSize = [380, 120];
            var cbErr = null;
            if (lastErr) {
                cbErr = d.add("checkbox", undefined, "Include last error: " + lastErr.label + " — " + lastErr.text.substr(0, 60));
                cbErr.value = true;
            }
            var whereTxt;
            if (!SITE) whereTxt = "→ saved on this computer  (이 컴퓨터에 저장)";
            else if (reportsFolder()) whereTxt = "→ " + HUB + "  /Reports";
            else whereTxt = "→ " + HUB + " offline: saved here, sent next time  (연결 안 됨: 보관 후 다음에 전송)";
            var where = d.add("statictext", undefined, whereTxt);
            where.enabled = false;
            var r = d.add("group"); r.orientation = "row"; r.alignment = ["fill", "top"];
            var bOpen = null;
            if (isAdminMac() || !SITE) { // the hub Mac (or a computer without a hub): one click to the reports
                bOpen = r.add("button", undefined, "Open Reports folder");
                bOpen.onClick = function () { var f = reportsFolder(); if (f) f.execute(); };
            }
            var sp = r.add("group"); sp.alignment = ["fill", "center"];
            r.add("button", undefined, "Cancel", { name: "cancel" });
            var bSend = r.add("button", undefined, "Send", { name: "ok" });
            et.active = true;
            if (d.show() !== 1) return;
            var body = "Description\n" + (et.text || "(no description)");
            if (cbErr && cbErr.value) body += "\n\nLast error\n   " + lastErr.label + " — " + lastErr.text + "  (" + lastErr.time.toString() + ")";
            var res = writeReport("user", body);
            var rMsg, rKind;
            if (res === "shared") { rMsg = "✓ Report sent — thank you · 리포트 전송 완료"; rKind = "ok"; }
            else if (res === "local") { rMsg = "✓ Report saved on this computer — report button › Open Reports folder · 리포트 저장됨"; rKind = "ok"; }
            else if (res === "pending") { rMsg = "Report saved · sent when " + HUB + " is back"; rKind = "warn"; }
            else { rMsg = "✕ Couldn't save the report (see Preferences > Scripting)"; rKind = "err"; }
            API.report(rMsg, rKind);
            if (!res) alert(sentNote(""), NAME);
        }

        // ---------- settings: pick the sections to show ----------
        function openSettings() {
            var d = new Window("dialog", "MOKIT — Settings");
            d.orientation = "column"; d.alignChildren = ["fill", "top"]; d.margins = 16; d.spacing = 8;
            var hdr = d.add("statictext", undefined, "Check the sections to show in the panel.\n패널에 보일 기능만 체크하세요.", { multiline: true });
            hdr.preferredSize = [320, 34];
            var list = d.add("panel", undefined, "Sections");
            list.orientation = "column"; list.alignChildren = ["fill", "top"]; list.margins = [12, 16, 12, 10]; list.spacing = 6;
            var cbs = [];
            for (var i = 0; i < SECTIONS.length; i++) {
                var g = list.add("group");
                g.orientation = "row"; g.alignChildren = ["left", "center"]; g.spacing = 8;
                var cb = g.add("checkbox", undefined, SECTIONS[i][1]);
                cb.preferredSize.width = 170;
                cb.value = isShown(SECTIONS[i][0]);
                var st = g.add("statictext", undefined, SECTIONS[i][2]);
                st.enabled = false;
                cbs.push(cb);
            }
            var q = d.add("group"); q.alignment = ["left", "top"];
            var bAll = q.add("button", undefined, "All on");
            var bNone = q.add("button", undefined, "All off");
            bAll.onClick = function () { for (var k = 0; k < cbs.length; k++) cbs[k].value = true; };
            bNone.onClick = function () { for (var k = 0; k < cbs.length; k++) cbs[k].value = false; };
            var r = d.add("group"); r.alignment = ["right", "top"];
            r.add("button", undefined, "Cancel", { name: "cancel" });
            r.add("button", undefined, "OK", { name: "ok" });
            if (d.show() !== 1) return;
            for (var j = 0; j < SECTIONS.length; j++) saveS("show_" + SECTIONS[j][0], cbs[j].value);
            // rebuild a moment later, outside this button's own click handler
            API._rebuild = rebuildUI;
            try { app.scheduleTask("try { $.global.Mokit._rebuild(); } catch (e) {}", 50, false); }
            catch (eS) { rebuildUI(); }
        }
        function rebuildUI() {
            try { if (hiddenWin) hiddenWin.close(); } catch (e) {}
            if (w instanceof Panel) {
                while (w.children.length > 0) w.remove(w.children[0]);
                var nw = buildUI(thisObj);
                nw.layout.layout(true); nw.layout.resize();
                if (nw.mokitRefresh) nw.mokitRefresh();
            } else {
                var b = w.bounds;
                w.close();
                var nw2 = buildUI(thisObj);
                nw2.bounds = b;
                nw2.show();
            }
        }

        function showHelp() {
            alert(
                NAME + " v" + VERSION + "\n\n" +
                "ANCHOR — 9-point anchor, layer stays in place\n" +
                "TEXT FIX — PSD text → editable, scale 100%, centered, same position\n100% · 0° — shape: Scale 100% + Rotation 0° · text: Scale 100% (same look, anchor stays)\n" +
                "INFLUENCE — select keys → value → In / Out / Both\n" +
                "TIMING — Down / Random: from where the top selected layer starts · Up: from the bottom one · Align: to the timeline bar (keys if selected, else layers)\n" +
                "EXPRESSION — loopOut Cycle / Ping / Offset / Cont. (Alt: loopIn) · Overshoot (Bounce / Speed / Settle, Live sliders) · Wiggle (Fade: slows to a stop) · On/Off · Clear\n" +
                "ARRANGE — pick a property and ORDER (Ascending = top smallest) → Spread (values) or Sort (layer order) · Fixed step counts from Base Small / Large\n" +
                "SHAPE — Split: one shape layer per group / path · Merge: shape layers → one layer (one group each)\n" +
                "REVEAL — keys start at the timeline bar · Precomp: slides inside its precomp (masks set the size) · Layer: each slides in from outside (Alt: grouped) · Mask: slides through a fixed mask, no precomp\n" +
                "PACK — Largest: comp = largest layer · Bottom: comp = lowest layer in the timeline · Fit All: comp = all selected layers (+ Pad) · Sep XY: separate Position\nOne layer only: transforms + keys stay on the precomp layer (3D outside, 2D inside)\nStyles out — layer styles go on the precomp layer (Reveal · Pack: largest styled layer)\n\n" +
                "Hover any button for details. ↑/↓ in number fields (Shift ×10).\n" +
                "Click a card title to fold it · Alt+click: open only that card.\nTop buttons ANC · EASE · TIME · ARR · REV · PRE jump straight to a card.\n" +
                "⚙ (top right): check only the sections you use — the others disappear.\n" +
                "Every action is one Undo step.\n\n" +
                "버튼에 마우스를 올리면 설명이 나옵니다. 숫자 칸에서 ↑/↓로 값 조절 (Shift ×10).\n" +
                "카드 제목 클릭: 접기 · Alt+클릭: 그 카드만 펼치기 · 상단 버튼: 해당 카드로 바로 이동\n⚙: 쓰는 기능만 체크해서 패널을 간단하게",
                NAME);
        }

        w.onResizing = w.onResize = function () { this.layout.resize(); updateScroll(); };
        if (w instanceof Window) w.onShow = function () { updateScroll(); };
        w.layout.layout(true);
        updateScroll();
        return w;
    }

    if (!$.global.MOKIT_HEADLESS) {
        var ui = buildUI(thisObj);
        if (ui instanceof Window) { ui.center(); ui.show(); }
        else { ui.layout.layout(true); ui.layout.resize(); if (ui.mokitRefresh) ui.mokitRefresh(); }
    }
})($.global.MOKIT_PANEL ? $.global.MOKIT_PANEL : this);
