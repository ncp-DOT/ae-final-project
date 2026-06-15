/*
After Effects ExtendScript - Task 3: Traditional Culture Explainer (skeleton)
Creates a segmented composition (0-15s,15-35s,35-60s,60-80s) with placeholder graphics and text.
*/

#target aftereffects
app.beginUndoGroup("AE_Final_Task3_Culture");

try {
    var comp = app.project.items.addComp("春分科普动画", 1920, 1080, 1, 80, 25);
    comp.bgColor = [0.08,0.08,0.12];

    var title = comp.layers.addText("春分 · 昼夜平分");
    title.property("Position").setValue([comp.width/2, 140]);
    var tDoc = new TextDocument("春分 · 昼夜平分");
    tDoc.fontSize = 64;
    tDoc.fillColor = [0.498,0.812,0.498];
    title.property("ADBE Text Properties").property("ADBE Text Document").setValue(tDoc);
    title.opacity.setValueAtTime(0,0);
    title.opacity.setValueAtTime(1,100);

    // Section 1: astronomy (0-15s)
    var s1 = comp.layers.addText("什么是春分？\n太阳直射赤道，昼夜各12小时");
    s1.property("Position").setValue([600, 520]);
    var s1Doc = new TextDocument(s1.property("Source Text").value.text);
    s1Doc.fontSize = 36;
    s1.property("ADBE Text Properties").property("ADBE Text Document").setValue(s1Doc);
    s1.opacity.setValueAtTime(2,0);
    s1.opacity.setValueAtTime(3,100);
    s1.opacity.setValueAtTime(14,100);
    s1.opacity.setValueAtTime(15,0);

    // Section 2: custom kite animation (15-35s)
    var kite = comp.layers.addSolid([1,0.2,0.2], "ANIM_风筝", 120, 160, comp.pixelAspect);
    kite.property("Position").setValueAtTime(16, [300, 800]);
    kite.property("Position").setValueAtTime(20, [600, 300]);
    kite.property("Position").setValueAtTime(25, [400, 200]);
    kite.property("Position").setValueAtTime(30, [700, 500]);
    kite.property("Position").setValueAtTime(34, [200, 250]);
    kite.rotation.setValueAtTime(16, 0);
    kite.rotation.setValueAtTime(34, 720);

    // Section 3: seed growth (35-60s)
    var seed = comp.layers.addSolid([0.6,0.4,0.2], "ANIM_种子", 80, 80, comp.pixelAspect);
    seed.property("Position").setValueAtTime(36, [400,700]);
    seed.property("Position").setValueAtTime(50, [400,300]);
    seed.scale.setValueAtTime(36, [100,100]);
    seed.scale.setValueAtTime(50, [150,200]);

    // ending
    var endText = comp.layers.addText("你的家乡春分有什么习俗？");
    endText.property("Position").setValueAtTime(61, [comp.width/2, comp.height/2 - 100]);
    var eDoc = new TextDocument("你的家乡春分有什么习俗？");
    eDoc.fontSize = 48;
    endText.property("ADBE Text Properties").property("ADBE Text Document").setValue(eDoc);

    var guide = comp.layers.addText("【导入配音与BGM并调整字幕时序】");
    guide.property("Position").setValue([comp.width/2, comp.height - 120]);
    guide.guideLayer = true;

    alert("科普动画骨架已创建：请导入配音、BGM，并为叶片使用修剪路径动画以达到生长效果。");
} catch (e) {
    alert("脚本执行出错：" + e.message);
}
app.endUndoGroup();
