import { AntesDespues } from "@/components/AntesDespues";
import { BarraDelSueno } from "@/components/BarraDelSueno";
import { CifrasTransparentes } from "@/components/CifrasTransparentes";
import { ComoAportar } from "@/components/ComoAportar";
import { FranjaTaller } from "@/components/FranjaTaller";
import { FraseDelDia } from "@/components/FraseDelDia";
import { HistoriaTaller } from "@/components/HistoriaTaller";
import { NegociosPereira } from "@/components/NegociosPereira";
import { Patrocinadores } from "@/components/Patrocinadores";
import { PieDePagina } from "@/components/PieDePagina";
import { cargarDatos, elegirFraseDelDia } from "@/lib/datos";

export const revalidate = 60;

export default async function Home() {
  const datos = await cargarDatos();
  const frase = elegirFraseDelDia(datos.frases);

  return (
    <div className="relative z-10">
      <FranjaTaller />
      <FraseDelDia texto={frase} />
      <HistoriaTaller />
      <main>
        <BarraDelSueno etapas={datos.etapas} />
        <CifrasTransparentes
          cifras={datos.cifras}
          gastos={datos.gastos}
          usandoEjemplo={datos.usandoEjemplo}
        />
        <AntesDespues items={datos.antesDespues} />
        <NegociosPereira cantidad={datos.cifras.negocios_beneficiados} />
        <ComoAportar />
        <Patrocinadores items={datos.patrocinadores} />
      </main>
      <PieDePagina />
    </div>
  );
}
