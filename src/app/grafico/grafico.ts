import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnDestroy,
  ViewChild,
} from '@angular/core';
import { Chart, ChartType, registerables } from 'chart.js';

// Registra todos los tipos de gráfico de Chart.js (doughnut, bar, line, etc.)
Chart.register(...registerables);

// Componente reutilizable: recibe los datos y dibuja un gráfico en un <canvas>.
@Component({
  selector: 'app-grafico',
  imports: [],
  template: '<canvas #lienzo></canvas>',
  styles: [
    ':host { display: block; position: relative; width: 100%; height: 100%; }',
    'canvas { display: block; }',
  ],
})
export class Grafico implements AfterViewInit, OnDestroy {
  @Input() tipo: ChartType = 'doughnut';
  @Input() labels: string[] = [];
  @Input() data: number[] = [];
  @Input() colores: string[] = [];

  @ViewChild('lienzo') lienzo!: ElementRef<HTMLCanvasElement>;
  private chart?: Chart;

  ngAfterViewInit(): void {
    this.chart = new Chart(this.lienzo.nativeElement, {
      type: this.tipo,
      data: {
        labels: this.labels,
        datasets: [{ data: this.data, backgroundColor: this.colores, borderWidth: 1 }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 14, font: { size: 12 } } },
        },
        scales: this.tipo === 'bar'
          ? { y: { beginAtZero: true, ticks: { precision: 0 } } }
          : {},
      },
    });
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }
}
