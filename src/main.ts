import { JsonPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  model,
  provideZonelessChangeDetection,
  signal,
} from '@angular/core';
import { Field, form, FormValueControl } from '@angular/forms/signals';
import { bootstrapApplication } from '@angular/platform-browser';

interface Test {
  name: string;
}

@Component({
  selector: 'required-model-test',
  template: `<div><input type="text" [field]="valueForm.name" /></div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Field],
})
export class RequiredModelTest implements FormValueControl<Test> {
  public readonly value = model<Test>({ name: 'well' });
  protected readonly valueForm = form<Test>(this.value);
}

@Component({
  selector: 'app-root',
  template: `<required-model-test [field]="valueForm"> Value: {{ value() | json }}`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Field, JsonPipe],
})
export class App {
  protected readonly value = signal<Test>({ name: 'hi there!' });
  protected readonly valueForm = form<Test>(this.value);
}

bootstrapApplication(App, { providers: [provideZonelessChangeDetection()] });
