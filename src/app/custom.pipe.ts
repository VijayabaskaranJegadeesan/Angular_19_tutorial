import { DatePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'custom',
  standalone: true
})
export class CustomPipe implements PipeTransform {

  private datePipe = new DatePipe('en-US');

  // Usage:
  //   {{ mobileNumber | custom }}        -> "+91 1234567890" (or "NA" when empty)
  //   {{ someDate | custom:'date' }}     -> "15-05-1993"
  transform(value: any, format?: string): any {
    if (format === 'date') {
      // 'yyyy' = calendar year. ('YY' is the week-based year and gives wrong results near New Year.)
      return this.datePipe.transform(value, 'dd-MM-yyyy');
    }

    if (value === '' || value === null || value === undefined) {
      return 'NA';
    }
    return '+91 ' + value;
  }

}
