import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-undo-toast',
  templateUrl: './undo-toast.html',
})
export class UndoToast {
  readonly message = input.required<string>();
  readonly undo = output<void>();
  readonly dismiss = output<void>();
}
