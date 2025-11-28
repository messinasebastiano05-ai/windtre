import React from 'react';
import { Car, Flame, Layers, Truck, Smartphone, CheckCircle2, Cpu, Phone, MapPin, ShieldCheck, Gauge } from 'lucide-react';
import InfoCard from './InfoCard';
import CoverageRow from './CoverageRow';

const PolicyDocument: React.FC = () => {
  return (
    <div className="w-full max-w-[210mm] min-h-[297mm] bg-white shadow-paper p-8 md:p-12 relative flex flex-col box-border font-sans text-gray-800 mx-auto">
      
      {/* HEADER */}
      <header className="flex flex-col sm:flex-row justify-between items-start border-b-[3px] border-w3orange pb-5 mb-8 gap-4 sm:gap-0">
        <div className="flex flex-col items-start">
          {/* Requested Logo */}
          <img 
            src="https://www.tuttointermediari.it/wp-content/uploads/2023/09/WindTre-Assicurazioni.jpg" 
            alt="WindTre Assicurazioni" 
            className="h-16 md:h-20 object-contain"
          />
        </div>
        <div className="text-right text-w3blue text-xs leading-relaxed">
          <strong>CERTIFICATO DI POLIZZA</strong><br />
          Nr. Polizza: WT-88192-CAR<br />
          Data emissione: 27/11/2025
        </div>
      </header>

      {/* INFO CARDS SECTION */}
      <section className="flex flex-col md:flex-row gap-5 mb-8">
        <InfoCard title="Contraente" labelColor="text-w3orange">
          <p className="text-sm font-bold text-w3blue m-0 leading-tight">Mattia Capurso</p>
          <p className="text-[11px] text-gray-500 mt-1">
            C.F. CPRMTT85P10H501X<br />Milano (MI)
          </p>
        </InfoCard>

        <InfoCard title="Veicolo" labelColor="text-w3orange">
          <p className="text-sm font-bold text-w3blue m-0 leading-tight">Porsche Cayenne</p>
          <div className="bg-white border border-gray-800 px-3 py-1 rounded mt-2 inline-block font-mono font-bold tracking-widest text-sm border-l-[6px] border-r-[6px] border-l-[#003399] border-r-[#003399] text-black">
            HA 000 AA
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[10px] text-w3blue font-medium bg-blue-50 px-2 py-1.5 rounded border border-blue-100">
            <Cpu size={14} />
            <span>Scatola Nera Installata</span>
          </div>
        </InfoCard>

        <div className="flex-1 bg-gradient-to-br from-white via-white to-orange-50 border border-w3orange rounded-xl p-4 flex flex-col justify-center text-right shadow-sm">
          <div className="text-[9px] text-w3orange uppercase font-extrabold tracking-wider mb-2">
            Totale Annuo
          </div>
          <div className="text-3xl text-w3orange font-extrabold leading-none">
            € 412,50
          </div>
          <div className="text-[9px] text-gray-500 font-medium mt-1 mb-1">
            Include <span className="text-w3blue font-bold">Sconto Scatola Nera</span>
          </div>
          <p className="text-[10px] text-green-600 font-bold mt-1 tracking-wide">
            ● PAGAMENTO COMPLETATO
          </p>
        </div>
      </section>

      {/* COVERAGE SECTION */}
      <section className="mb-8">
        <h2 className="text-lg text-w3blue font-extrabold mb-6 border-l-[5px] border-w3orange pl-4">
          Le tue coperture
        </h2>

        <div className="space-y-0">
          <CoverageRow 
            icon={<Car size={24} />}
            title="Responsabilità Civile Auto (RCA)"
            description="È la base obbligatoria. Paga i danni che la tua auto provoca agli altri (persone o cose) in un incidente, anche se guidava qualcun altro."
            limit="€ 6.070.000"
            limitLabel="Massimale Unico"
          />
          
          <CoverageRow 
            icon={<Flame size={24} />}
            title="Furto e Incendio"
            description="Ti rimborsiamo se l'auto viene rubata (e non ritrovata) o distrutta dal fuoco. Include anche i danni da tentato furto (es. serratura forzata)."
            limit="€ 14.500"
            limitLabel="Valore Attuale"
          />

          <CoverageRow 
            icon={<Layers size={24} />}
            title="Cristalli"
            description="Copre la riparazione o sostituzione del parabrezza e dei finestrini se si rompono o scheggiano (es. un sasso in autostrada)."
            limit="€ 1.000"
            limitLabel="Max per evento"
          />

          <CoverageRow 
            icon={<Truck size={24} />}
            title="Assistenza Stradale H24"
            description="Non rimani mai a piedi. Invio carroattrezzi gratuito in caso di guasto o incidente, ovunque ti trovi. Include auto sostitutiva."
            limit="Illimitato"
            limitLabel="Italia ed Europa"
            isLast={true}
          />
        </div>
      </section>

      {/* TELEMATICS SECTION */}
      <section className="mb-8">
        <h2 className="text-lg text-w3blue font-extrabold mb-6 border-l-[5px] border-w3orange pl-4 flex items-center gap-2">
          Servizi Telematici Inclusi
          <span className="text-[10px] bg-w3blue text-white px-2 py-0.5 rounded-full font-medium tracking-wide uppercase align-middle">
            Black Box Active
          </span>
        </h2>

        <div className="space-y-0">
          <CoverageRow 
            icon={<Phone size={24} />}
            title="Chiamata d'Emergenza (eCall)"
            description="In caso di incidente grave rilevato dai sensori d'impatto, la centrale operativa ti contatta immediatamente e invia i soccorsi."
            limit="Attivo"
            limitLabel="Centrale H24"
          />
          
          <CoverageRow 
            icon={<MapPin size={24} />}
            title="Tracking & Recupero Furto"
            description="Se la tua auto viene rubata, attiviamo la localizzazione GPS ad alta precisione per supportare le Forze dell'Ordine nel recupero."
            limit="Incluso"
            limitLabel="GPS Satellitare"
          />

          <CoverageRow 
            icon={<ShieldCheck size={24} />}
            title="Analisi Sinistro & Tutela"
            description="La Black Box registra velocità e dinamica dell'impatto. I dati oggettivi ti proteggono in caso di contestazione della ragione."
            limit="Incluso"
            limitLabel="Valore Legale"
          />

          <CoverageRow 
            icon={<Gauge size={24} />}
            title="Monitoraggio Stile di Guida"
            description="Il dispositivo valuta il tuo stile di guida generando un Safety Score. Un punteggio elevato ti garantisce sconti extra al rinnovo."
            limit="Attivo"
            limitLabel="Bonus Virtuoso"
            isLast={true}
          />
        </div>
      </section>

      {/* PROMO BOX */}
      <section className="mt-4 bg-orange-50/80 p-5 rounded-xl border border-dashed border-w3orange flex items-center gap-4">
        <div className="text-w3orange text-3xl shrink-0 pl-2">
          <Smartphone size={32} />
        </div>
        <div>
          <strong className="text-w3blue text-sm block mb-1 uppercase tracking-wide">Cliente WindTre</strong>
          <p className="text-[11px] text-gray-600 leading-relaxed m-0">
            Con questa polizza hai attivato la promo <strong>+50 GIGA AL MESE</strong> sul numero associato 339.***.99. 
            Monitora lo stile di guida dall'App WindTre per ottenere sconti al rinnovo.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-auto pt-8 border-t border-gray-200 flex justify-between items-end text-[10px] text-gray-400">
        <div className="w-2/3">
          <strong className="block text-gray-500">Wind Tre S.p.A.</strong>
          Sede Legale: Largo Tullio de Piscopo, 10 - 20090 Assago (MI).<br />
          Documento generato digitalmente. Per assistenza sinistri: 800.900.900
        </div>
        <div className="w-1/3 text-center flex flex-col items-center">
          <div className="font-serif text-2xl text-w3orange italic mb-1">
            WindTre Insurance
          </div>
          <div className="border-t border-gray-300 w-full pt-1">
            Firma Autorizzata
          </div>
        </div>
      </footer>

    </div>
  );
};

export default PolicyDocument;