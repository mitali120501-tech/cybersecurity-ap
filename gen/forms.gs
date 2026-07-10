/**
 * forms.gs — Google Apps Script template. gen/make_apps_script.py inlines DATA below and writes
 * gen/out/<unit>.forms.gs. Paste into script.google.com and run buildForms(). Creates one GRADED
 * Google Form quiz per topic (a "class") in your Drive, with answer keys + point values.
 */
var DATA = /*__FORMS_DATA__*/ [];

function buildForms() {
  DATA.forEach(function (f) {
    var form = FormApp.create(f.title);
    form.setIsQuiz(true);
    form.setDescription("AP Cybersecurity - Unit " + f.unit + " - auto-generated graded quiz.");
    f.questions.forEach(function (q) {
      if (q.type === "mcq" || q.type === "multi") {
        var item = (q.type === "mcq") ? form.addMultipleChoiceItem() : form.addCheckboxItem();
        item.setTitle("[" + q.atom + "] " + q.prompt).setPoints(q.points || 1);
        var ans = (q.type === "mcq") ? [q.answer] : (q.answer || []);
        var choices = q.options.map(function (opt, idx) {
          return item.createChoice(opt, ans.indexOf(idx) !== -1);
        });
        item.setChoices(choices);
        if (q.explain) item.setFeedbackForIncorrect(FormApp.createFeedback().setText(q.explain).build());
      } else { // short
        var ti = form.addTextItem();
        ti.setTitle("[" + q.atom + "] " + q.prompt).setPoints(q.points || 1);
        if (q.accept && q.accept.length) {
          ti.setGeneralFeedback(FormApp.createFeedback().setText("Accepted: " + q.accept.join(", ")).build());
        }
      }
    });
    Logger.log("Created form: " + form.getEditUrl());
  });
}
