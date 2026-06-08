import { Routes } from '@angular/router';
import { User } from './user/user';
import { StructuralNgIfAndIf } from './structural-ng-if-and-if/structural-ng-if-and-if';
import { Signals } from './signals/signals';
import { LinkedSignal } from './linked-signal/linked-signal';
import { Directives } from './directives/directives';
import { PageNotFound } from './page-not-found/page-not-found';
import { BuiltInPipe } from './built-in-pipe/built-in-pipe';
import { TemplateDrivenFome } from './template-driven-fome/template-driven-fome';
import { Profile } from './profile/profile';
import { Databinding } from './databinding/databinding';
import { Crud } from './crud/crud';
import { CreateUser } from './create-user/create-user';
import { UpdateUser } from './update-user/update-user';
import { ViewUser } from './view-user/view-user';
export const routes: Routes = [
    // {
    //     path:'',
    //     component: User
    // },
    // {
    //     path:'user',
    //     redirectTo:'User',
    //     pathMatch:'full'
        
    // },
    {
        path:'user',
        component: User
    },
    {
        path:'structuraldirectives',
        component: StructuralNgIfAndIf

    },
    {
        path:'signals',
        component: Signals
    },
    {
        path:'linkedsignals',
        component: LinkedSignal
    },
    {
       path:'directives',
       component: Directives
    },
    {
        path :'databinding',
        component: Databinding

    },
    {
        path:'bult-in-pipe',
        component: BuiltInPipe
    },
    {
        path:'template-driven-form',
        component: TemplateDrivenFome
    },
    {
        path:'profile',
        component: Profile
    },
    {
        path:'crud',
        component: Crud
    },
    { 
        path :'create-user',
        component: CreateUser

    },
    {
        path:'update-user/:id',
        component: UpdateUser
    },
    {
        path:'view-user/:id',
        component: ViewUser
    },
   
    {
        path:'**',
        component: PageNotFound
    }
];
