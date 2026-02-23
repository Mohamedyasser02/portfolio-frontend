import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Home } from './layout/home/home';
import { Projects } from './layout/projects/projects';
import { Skills } from './layout/skills/skills';
import { About } from './layout/about/about';
import { Dashboard } from './dashboard/dashboard';

export const routes: Routes = [
    {path:'',component:Layout,children:[
        {path:'',redirectTo:'home',pathMatch:'full'},
        {path:'home',component:Home},
        {path:'projects',component:Projects},
        {path:'skills',component:Skills},
        {path:'about',component:About}
        
    ]},

    {path:'dashboard',component:Dashboard ,children:[
        
    ]}


];
