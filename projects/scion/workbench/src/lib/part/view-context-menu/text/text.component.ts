import {Component, input} from '@angular/core';
import {SciTextPipe} from '@scion/components/text';

@Component({
  selector: 'wb-text',
  template: '{{(text() | sciText)()}}',
  styleUrl: './text.component.scss',
  imports: [
    SciTextPipe,
  ],
})
export class TextComponent {

  public readonly text = input.required<string>();
}
