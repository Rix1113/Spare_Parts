import { Component, computed, signal } from '@angular/core';

interface VehicleInfo {
  label: string;
  value: string;
}

interface GroupCard {
  id: string;
  title: string;
  image: string;
}

interface SparePart {
  position: string;
  name: string;
  code: string;
  price: string;
  stock: number;
}

interface DiagramDetails {
  id: string;
  title: string;
  image: string;
  parts: SparePart[];
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
   protected readonly brand = 'BMW';
  protected readonly model = '525d';
  protected readonly language = 'Estonian';
  protected readonly selectedDiagramId = signal<string | null>(null);

  protected readonly vehicleFacts: VehicleInfo[] = [
    { label: 'Model', value: 'MX31' },
    { label: 'Vehicle date', value: '21.06.2011' },
    { label: 'series_code', value: 'F11' },
    { label: 'series_description', value: "5' F11" },
    { label: 'made for region', value: 'ECE' },
    { label: 'Engine', value: 'N57 (3000CC / 150kW)' },
    { label: 'Gearbox', value: 'Automatic' },
    { label: 'drive', value: 'RWD' },
    { label: 'bodyStyle', value: 'Touring' },
    { label: 'Color', value: 'SOPHISTOGRAU BRILLANTEFFEKT METALLI (B90)' },
    { label: 'Interior color', value: 'LEDER DAKOTA/SCHWARZ (LCSW)' },
    { label: 'door', value: '5' },
    { label: 'steering', value: 'Left hand drive' }
  ];

  protected readonly categories: GroupCard[] = [
    { id: 'short-engine', title: 'Short engine', image: 'https://picsum.photos/seed/engine/520/360' },
    { id: 'timing-case', title: 'Timing case', image: 'https://picsum.photos/seed/timing/520/360' },
    { id: 'engine-block', title: 'Engine block', image: 'https://picsum.photos/seed/block/520/360' },
    { id: 'oil-pan', title: 'Oil pan/oil level indicator', image: 'https://picsum.photos/seed/oil/520/360' },
    { id: 'engine-mount', title: 'Engine block mounting parts', image: 'https://picsum.photos/seed/mount/520/360' },
    { id: 'cylinder-head', title: 'Cylinder head', image: 'https://picsum.photos/seed/head/520/360' }
  ];

  protected readonly diagrams: DiagramDetails[] = [
    {
      id: 'timing-case',
      title: 'Belt Drive Climate Compressor',
      image: 'https://picsum.photos/seed/diagram/1000/860',
      parts: [
        { position: '01', name: 'Ribbed v-belt', code: '11288477788', price: '€54.90', stock: 6 },
        { position: '02', name: 'Mechanical belt tensioner', code: '11287800333', price: '€132.00', stock: 3 },
        { position: '03', name: 'Protection cap adjusting pulley', code: '11287802640', price: '€12.90', stock: 18 },
        { position: '04', name: 'ISA screw', code: '11287811798', price: '€1.90', stock: 54 },
        { position: '05', name: 'Deflection pulley', code: '11287800562', price: '€43.50', stock: 5 },
        { position: '06', name: 'Protection cap', code: '11281435114', price: '€8.30', stock: 11 },
        { position: '07', name: 'Deflection pulley', code: '11287556251', price: '€47.00', stock: 2 }
      ]
    }
  ];

  protected readonly selectedDiagram = computed(() => {
    const selectedId = this.selectedDiagramId();
    return this.diagrams.find((diagram) => diagram.id === selectedId) ?? null;
  });

  protected openDiagram(cardId: string): void {
    this.selectedDiagramId.set(cardId);
  }

  protected goBack(): void {
    this.selectedDiagramId.set(null);
  }
}
