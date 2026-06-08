import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { User } from './user/user';
import { Databinding } from './databinding/databinding';
import { Directives } from './directives/directives';
import { StructuralNgIfAndIf } from './structural-ng-if-and-if/structural-ng-if-and-if';
import { StructureDirectivesNgforandfor } from './structure-directives-ngforandfor/structure-directives-ngforandfor';
import { Signals } from './signals/signals';
import { LinkedSignal } from './linked-signal/linked-signal';

@Component({
  selector: 'app-root',
  // imports: [RouterOutlet,User,Databinding,Directives,StructuralNgIfAndIf,StructureDirectivesNgforandfor,Signals,LinkedSignal],
  imports: [RouterOutlet,RouterLink,RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('crud');
}
