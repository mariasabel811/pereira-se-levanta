export type EstadoEtapa = "pendiente" | "en_progreso" | "cumplida";

export type FraseDiaria = {
  id: string;
  texto: string;
  activa: boolean;
  orden: number;
};

export type EtapaSueno = {
  id: string;
  orden: number;
  titulo: string;
  estado: EstadoEtapa;
  foto_url: string | null;
  fecha_cumplida: string | null;
};

export type Gasto = {
  id: string;
  fecha: string;
  que_se_compro: string;
  negocio_pereira: string;
  valor: number;
  factura_url: string | null;
};

export type ResumenCifras = {
  total_recolectado: number;
  total_gastado: number;
  disponible: number;
  negocios_beneficiados: number;
};

export type FotoAntesDespues = {
  id: string;
  titulo_corto: string | null;
  foto_antes_url: string;
  foto_despues_url: string;
  orden: number;
};

export type Patrocinador = {
  id: string;
  nombre: string;
  logo_url: string;
  orden: number;
  activo: boolean;
};

export type DatosPagina = {
  frases: FraseDiaria[];
  etapas: EtapaSueno[];
  cifras: ResumenCifras;
  gastos: Gasto[];
  antesDespues: FotoAntesDespues[];
  patrocinadores: Patrocinador[];
  ultimaActualizacion: string | null;
};
