/* The list of courses. To add one: put its folder next to the others and add a block here.
   The home page, the search, the sync and the course page all read this file. */
window.COURSES = [
  { id:"solid", folder:"solid", name:"Solid State Physics", short:"Solid State", words:["Solid","State","Physics"],
    art:"lattice", palette:{ground:"#2036E8", on:"#FFFFFF", second:"#93A4FF", third:"#FF8A5C", accent:"#2036E8", accentDark:"#9DADFF", tint:"#EEF0FD", night:"#0B1140", nightCard:"#141C58"},
    globals:{data:"SSP_DATA", drill:"SSP_DRILL", lab:"SSP_LAB", book:"SSP_BOOK"},
    elements:"SSP_ELEMENTS",              // the periodic table: solid/elements.js, drawn by core/elements.js
    plainText:true,                       // data.js holds plain text, not HTML
    exam:"2 hours, 6 questions, out of 27",
    keys:{progress:"ssp-trainer-v1", sync:"ssp-sync-v1", exam:"ssp-exam-v1"},
    gist:{file:"ssp-progress.json", desc:"Solid State Trainer progress (synced by the app, do not edit)"} },

  { id:"semi", folder:"semi", name:"Semiconductor Photonics", short:"Semiconductors", words:["Semi\u00ADconductor","Photonics"],
    art:"mode", palette:{ground:"#006B52", on:"#FFFFFF", second:"#7CE0B4", third:"#FFE45C", accent:"#006B52", accentDark:"#7CE0B4", tint:"#EAF4F0", night:"#04231B", nightCard:"#0B372C"},
    globals:{data:"SSP_DATA", drill:"SSP_DRILL", lab:"SSP_LAB", book:"SSP_BOOK", exer:"SPT_EXER"},
    exam:"1 h 30, 2 exercises, out of 30",
    keys:{progress:"spt-trainer-v1", sync:"spt-sync-v1", exam:"spt-exam-v1"},
    gist:{file:"spt-progress.json", desc:"Photonics Trainer progress (synced by the app, do not edit)"} },

  { id:"radio", folder:"radio", name:"Photonics and Radiometry", short:"Radiometry", words:["Photonics","and","Radio\u00ADmetry"],
    art:"lambert", palette:{ground:"#FFB000", on:"#231300", second:"#F2541B", third:"#FFF3D6", accent:"#8F4B00", accentDark:"#FFC24A", tint:"#FCF3DF", night:"#2A1700", nightCard:"#402505"},
    globals:{data:"PRT_DATA", drill:"PRT_DRILL", lab:"PRT_LAB", book:"PRT_BOOK", exer:"PRT_EXER"},
    bookPages:"pages",                    // the study book is made of page images, packed one file per chapter
    extra:{file:"electronics.js", global:"PRT_ELEC", name:"Electronics from zero", desc:"An extra section, from Ohm's law to the lock-in"},   // a second book in its own section, outside the exam statistics
    exam:"1 exercise and 1 theory question, out of 30",
    keys:{progress:"prt-trainer-v1", sync:"prt-sync-v1", exam:"prt-exam-v1"},
    gist:{file:"prt-progress.json", desc:"Radiometry Trainer progress (synced by the app, do not edit)"} }
];
