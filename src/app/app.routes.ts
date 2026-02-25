import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Home } from './layout/home/home';
import { Projects } from './layout/projects/projects';
import { Skills } from './layout/skills/skills';
import { About } from './layout/about/about';
import { Dashboard } from './dashboard/dashboard';
import { SignIn } from './dashboard/sign-in/sign-in';
import { HandleProjects } from './dashboard/handle-projects/handle-projects';
import { HandleSkills } from './dashboard/handle-skills/handle-skills';
import { HandleAbout } from './dashboard/handle-about/handle-about';
import { HandleContact } from './dashboard/handle-contact/handle-contact';

export const routes: Routes = [
    {path:'',component:Layout,children:[
        {path:'',redirectTo:'home',pathMatch:'full'},
        {path:'home',component:Home},
        {path:'projects',component:Projects},
        {path:'skills',component:Skills},
        {path:'about',component:About}
        
    ]},
    {path:'sign-in',component:SignIn},
    {path:'dashboard',component:Dashboard ,children:[
        {path:'',redirectTo:'handle-projects',pathMatch:'full'},
        {path:'handle-projects',component:HandleProjects},
        {path:'handle-skills',component:HandleSkills},
        {path:'handle-about', component:HandleAbout},
        {path:'handle-contact', component: HandleContact}
    ]}


];
