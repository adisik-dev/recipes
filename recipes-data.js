// One entry per recipe. Add a new object here whenever you add a recipe page.
// "tags" is also what search matches against, along with the title.
const RECIPES = [
  {
    title: "מרק מיסו",
    url: "recipes/miso-soup.html",
    tags: ["יפני", "מרק"],
    time: "15 דקות"
  },
  {
    title: "אצבעות שניצל לילדים",
    url: "recipes/schnitzel-fingers-kids.html",
    tags: ["אוכל לילדים", "מנות עיקריות"],
    time: "1.5 שעה"
  },
  {
    title: "עוף מוקפץ ברוטב סויה ודבש",
    url: "recipes/soy-honey-chicken-stirfry.html",
    tags: ["מנות עיקריות", "עוף"],
    time: "30 דקות"
  },
  {
    title: "כדורי בשר \"קיפודיים\" בסיר לחץ",
    url: "recipes/hedgehog-meatballs-pressure-cooker.html",
    tags: ["מנות עיקריות", "בשר", "סיר לחץ"],
    time: "30 דקות"
  },
  {
    title: "רצועות עוף מוקפצות ברוטב גוצ'וג'אנג",
    url: "recipes/gochujang-chicken-strips.html",
    tags: ["מנות עיקריות", "עוף", "מטבח קוריאני"],
    time: "40 דקות"
  },
  {
    title: "עוגת שוקולד של מורן",
    url: "recipes/moran-chocolate-cake.html",
    tags: ["קינוחים", "עוגות"],
    time: "40 דקות"
  },
  {
    title: "ארוחת בלונז אסיאתי עם נודלס בסיר אחד",
    url: "recipes/asian-bolognese-noodles-one-pot.html",
    tags: ["אסיאתי", "ארוחות לילדים", "בסיר אחד"],
    time: "40 דקות"
  },
  {
    title: "קציצות דגים באיירפרייר",
    url: "recipes/fish-patties-airfryer.html",
    tags: ["מנות עיקריות", "דגים"],
    time: "30 דקות"
  },
  {
    title: "פרגיות ב-10 דקות",
    url: "recipes/pargiot-10-minutes.html",
    tags: ["מנות עיקריות", "עוף", "אסיאתי"],
    time: "30 דקות"
  },
  {
    title: "עוף טריאקי עם אטריות בסיר אחד",
    url: "recipes/teriyaki-chicken-noodles-one-pot.html",
    tags: ["מנות עיקריות", "עוף", "אסיאתי", "בסיר אחד"],
    time: "20 דקות"
  },
  {
    title: "מרק בצל פרווה בכמות קטנה",
    url: "recipes/onion-soup-parve-small.html",
    tags: ["מרקים", "צמחוני"],
    time: "40 דקות"
  },
  {
    title: "עוף בדבש וגוצ'וג'אנג",
    url: "recipes/honey-gochujang-chicken.html",
    tags: ["מנות עיקריות", "עוף", "מטבח קוריאני"],
    time: "20 דקות"
  },
  {
    title: "קציצות פינתי",
    url: "recipes/pinati-meatballs.html",
    tags: ["מנות עיקריות", "בשר"],
    time: "2 שעות"
  },
  {
    title: "פנקייק קלאסי ב-10 דקות",
    url: "recipes/classic-pancakes-10-minutes.html",
    tags: ["ארוחת בוקר", "קינוחים"],
    time: "10 דקות"
  },
  {
    title: "שניצל של אבא",
    url: "recipes/dads-schnitzel.html",
    tags: ["מנות עיקריות", "איירפרייר"],
    time: "45 דקות"
  },
  {
    title: "פרגיות עם אורז ועדשים כתומים בסיר אחד",
    url: "recipes/pargiot-rice-lentils-one-pot.html",
    tags: ["מנות עיקריות", "עוף", "בסיר אחד"],
    time: "35 דקות"
  },
  {
    title: "פנקייק חלבון",
    url: "recipes/protein-pancakes.html",
    tags: ["ארוחת בוקר", "חלבון"],
    time: "10 דקות"
  },
  {
    title: "פרגיות ואורז אדום בסיר אחד",
    url: "recipes/chicken-and-red-rice-one-pot.html",
    tags: ["מנות עיקריות", "עוף", "בסיר אחד"],
    time: "50 דקות"
  },
  {
    title: "פוטטוס קריספיים באיירפרייר",
    url: "recipes/crispy-potatoes-airfryer.html",
    tags: ["תוספות", "איירפרייר", "צמחוני"],
    time: "45 דקות"
  },
  {
    title: "שווארמה א לה עדי",
    url: "recipes/shawarma-a-la-adi.html",
    tags: ["מנות עיקריות", "עוף", "איירפרייר"],
    time: "30 דקות"
  },
  {
    title: "אפונה עדינה ברוטב עגבניות",
    url: "recipes/peas-in-tomato-sauce.html",
    tags: ["תוספות", "צמחוני"],
    time: "30 דקות"
  },
  {
    title: "שוקיים ואורז בסמטי אדום בשקית צלייה",
    url: "recipes/chicken-drumsticks-red-basmati-roasting-bag.html",
    tags: ["מנות עיקריות", "עוף", "שקית צלייה"],
    time: "כשעה ורבע בתנור"
  },
  {
    title: "עוף ברביקיו היקורי במחבת",
    url: "recipes/hickory-bbq-chicken-skillet.html",
    tags: ["מנות עיקריות", "עוף"],
    time: "20 דקות"
  }
];
