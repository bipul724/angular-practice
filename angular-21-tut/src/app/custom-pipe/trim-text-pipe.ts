import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'trimText',
})
export class TrimTextPipe implements PipeTransform {
  transform(value: string, ...args: number[]): string {
    if (args.length) {
      let num = Number(args[0]);
      return value.substring(0, num);
    }
    else {
      return value.substring(0, 10);
    }

  }
}
