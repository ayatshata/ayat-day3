import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'sliceDescription',
  standalone: true
})
export class SliceDescriptionPipe implements PipeTransform {
  transform(value: string, length: number = 30): string {
    if (!value) return '';
    return value.length > length ? value.slice(0, length) + '...' : value;
  }
}
