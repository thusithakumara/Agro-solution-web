import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import Chart from 'chart.js/auto'

@Component({
  selector: 'app-monthly-report',
  standalone: false,
  templateUrl: './monthly-report.component.html',
  styleUrl: './monthly-report.component.scss'
})
export class MonthlyReportComponent implements AfterViewInit  {
 
 
  @ViewChild('acquisitions', { static: false }) chartContainer!: ElementRef<HTMLCanvasElement>;
  chart: Chart | undefined;

  ngAfterViewInit(): void {
    if (!this.chartContainer) {
      console.error('Chart container not found!');
      return;
    }

    const data = [
      { year: 2010, count: 10 },
      { year: 2011, count: 20 },
      { year: 2012, count: 15 },
      { year: 2013, count: 25 },
      { year: 2014, count: 22 },
      { year: 2015, count: 30 },
      { year: 2016, count: 28 },
    ];

    this.chart = new Chart(this.chartContainer.nativeElement, {
      type: 'bar',
      data: {
        labels: data.map(row => row.year),
        datasets: [
          {
            label: 'Acquisitions by year',
            data: data.map(row => row.count),
            backgroundColor: 'rgba(27, 167, 27, 0.5)'
          }
        ],
        
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    });
  }

  }



 

  

//npm install chart.js


