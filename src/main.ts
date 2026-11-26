import "./styles.css";
import { initSync } from "./state";
import { initColumn } from "./views/column";
import { initCurriculum } from "./views/curriculum";
import { initHeader, initTabs } from "./views/header";
import { initRoadmap } from "./views/roadmap";
import { initSchools } from "./views/schools";
import { initToolkit } from "./views/toolkit";

initHeader();
initTabs();
initSchools();
initCurriculum();
initColumn();
initRoadmap();
initToolkit();
initSync();
