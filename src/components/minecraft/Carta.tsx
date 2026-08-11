"use client";

import { useState, useMemo, useRef } from "react";
import { useGame } from "@/lib/store";
import { useT } from "@/lib/useT";
import { McButton } from "./McButton";
import { useSounds } from "@/hooks/useSounds";
import { PixelIcon } from "./PixelIcon";
import { VoiceMessageModal } from "./VoiceMessageModal";
import "@/app/carta-letter.css";

const FULL_LETTER = `Gracias por este mes x2

aquí estamos nuevamente un mes mas a tu lado, contigo los días se pasan volando literalmente, en este mes pasaron muchas, muchas, MUCHAS cosas, desde nuestra primera vez juntas hasta entrar en vacaciones noches de desvelo Minecraft, y amor mucho amor sobre todo. no te miento si te digo que cada día me enamoro mas de ti es la verdad cada día descubro algo nuevo de ti que me hace enamorarme mas, desde las cosas mas mínimas hasta las mas grandes.

hablas conmigo de una forma no se diferente con un tono de voz distinto, mas suave, tierno no lo se pero se que es un tono de voz que solo me pertenece a mi, que solo yo tengo el privilegió de escuchar, me da una sensacion extraña, que me hace sentir (alerta de cursileria ligeramente cringe y fuerte) las mariposas sip las mariposas en el estomago (del otro tipo de mariposas no vamos a hablar ahora).

cada dia me levanto y en serio no puedo evitarlo le doy gracias a dios por ponerte en mi camino, en mi vida por dejarme conocerte, no quiero nunca terminar de conocerte.

Mi primera psicologa siempre decia que todo esto la vida las cosas eran como un camino, una montaña llegar a la meta, era el objetivo pero siempre habrian problemas cosas feas por el camino cosas que quizas hagan que se te quiten las ganas de avanzar pero tambien habrian cosas lindas mariposas, animales con el tiempo aprendi que tal vez el camino se puede poner feo muchas veces y se te pueden quitar las ganas de seguir, pero nunca te puedes rendir porque dios o la vida depende como lo veas siempre tiene algo bueno esperando por ti.

y que bueno que no hice "cosas malas" todas esas veces que quise (ya se que suena depresivo pero toca fluir) porque si habia algo muy muy bueno esperando por mi, o mas bien alguien, eres mi razon de seguir adelante, de levantarme cada dia, de reir aunque las situaciones no sean las mejores, tu simplemente eres mi razon de ser.

volviendo al punto el camino contigo no me da miedo que cosas vengan en el camino porque se que estando contigo nada malo puede pasar, es como si estando contigo me metiera en una burbuja con noise cancelation, con DnD con todo mi mente se silencia, todo se detiene por un segundo y solo existo a tu lado flotando, a tu lado.

Mi Psicologa tambien me decia que, cuando no pudiera mas, cuando mi mundo estuviera a punto de derrumbarse, cerrara los ojos y me imaginara a un animal conmigo que me protegia, y me calmara, creo que si ahora me pasara eso, al cerrar los ojos solamente estaria contigo, me das paz, paz de verdad.

mi mente esta en silencio estando contigo, y puede que suene extraño eso pero es que como persona que sobrepiensa hasta mas no poder y tiene que medicarse para callar a su mente, es muy importante y valioso para mi la paz y el silencio que me das, por eso para mi los silencios "incomodos" o prolongados no son incomodos, disfruto el silencio de mi mente mientras que con otra persona seria algo tipo "QUE DIGO QUE DIGO, PIENSA PIENSA, DIOS MIO DI ALGO DI ALGO LESBIANA DE MIERDA" esa es una Version tranquila de como suena o sonaba mi mente contigo nunca me paso eso nunca, siempre tenia algo que decir y si no, no se sentia incomodo.

Otra de las cosas que mas valoro de nuestra relacion es que puedo ser yo misma, la cosa mas turbia de mi boca y se que vas a vibear conmigo y te vas a reir, puedo de verdad decir cada cosa que pasa por mi mente y sera normal y nada raro tu me conoces asi me conoces a mi a la verdadera yo mientras que las otras personas conocieron mi Version callada shy que no era graciosa la unica broma que logre hacer una vez fue "que hacemos?" yo: "algo" mjm… basado en hechos reales JAJAJAJAJA.

tu realmente tienes la Version completa de mi no tienes ni la prueba de 7 dias ni la subscrpcion media tienes todo todo de mi lo tienes desde las cosas malas hasta las cosas buenas todo en pocas palabras tienes el paquete completo la combi' completa.

Pensaba que el amor no existia que era solo un invento que nadie verdaderamente lo sentia y que si existia en verdad dolia y dolia con cojones, me rendi con el amor durante mucho tiempo estuve "disfrtutando" la vida sola, solo eramos yo la pc y VS Code cada dia noche y tarde, pensaba que eso era estar bien, estar feliz y que si me enamoraba todo saldria mal como las ultimas veces y eso solo atrasaria todo mi progreso, que mentira tan grande tenia en la cabeza, no hay nada mas hermoso en el mundo que amar, ah no si claro tu, pero aun mas hermoso es el poder amarte a ti.

Genuinamente me enseñaste lo que es el amor, no creo que lo que aprendi que era amor lo fuera genuinamente, amor es lo que siento cada dia por ti, amor es querer verte crecer, avanzar, ganar, triunfar, y si toca verte caer estare ahi para decirte que todo estara bien, y hacer todo lo que este en mis manos para hacer que lo este.

quiero estar ahi para ser la primera en correr abrazarte cuando logres tus metas, para sentirme orgullosa de ti, para sentirme orgullosa de que a mi lado tengo a la persona mas valiente que he conocido, porque por mas que la vida te haga caer te vuelves a levantar y aunque sabes que es una mierda sigues, sigues ahi, no dejas que nada pueda contigo, porque eres mas fuerte que todo lo que venga, estoy realmente segura de eso, eres mi ejemplo a seguir.

No se como pase de ser una mujeriega una "chinga y abandona" (no entremos en detalle de eso) pase a amar a amar de verdad, amar genuinamente, a querer solo tu bienestar, a querer tu felicidad.

Y aunque a veces sientas que no puedes mas que todo es una mierda, yo siempre estare para ti para escucharte y ayudarte en lo que pueda, nadie tiene una vida perfecta nadie absolutamente nadie, todos tienes problemas, todos la pasan mal a veces la diferencia es que algunos eligen ser valientes y aguantar y otros no, mi vida tampoco es perfecta, ni siquiera se acerca si quiera un poquito a serlo, yo tambien tengo problemas, discusiones, pero eligo recordar que tal vez la vida no es tan mierda porque despues de todo te tengo a ti, entonces tan malo no puede ser.

mientras que tu estes conmigo, puedo reirme de lo que sea que me pase y seguir, seguir seguir y seguir, se que la vida me tiene algo muy muy bueno preparado y definitivamente se que tu tienes algo que ver, en general la idea de casarme nunca me gusto cambiar de apellido al de mi "esposo" ughhhhhh, tener que compartir una vida con esa persona sin ser libre sin volver poder a ser libre, siendo "propiedad" de alguien (se que suena actually feo pero asi lo pensaba).

pero si es contigo? dale donde tengo que firmar, quiero casarme contigo, trabajar, darte la vida que mereces, comprarte cada antojo que quieras, hacer que nunca te falte nada, ni en el amor ni en lo material.

estando conmigo no quiero que nunca te quedes con ganas de nada, ni un beso ni un abrazo ni un "te amo", mi meta cada dia es enseñarte lo mucho que te amo, enseñarte todo el amor que tengo en mi Corazon para darte, a mi no me tienes que decir las cosas dos veces en general no me las tienes que decir si tu quieres algo yo lo voy a saber, aprendi a leerte, a entenderte, aprendi a amar aprendi a amarte.

y ya que estamos en el subtema "ganas", no queria sacar tema sexual aqui pero es importante, quiero que sepas que que yo diga cosas explicitas a veces o sexuales, no significa que te respete menos, o te vea como un "objeto", en absoluto significa eso, significa que siento que tu cuerpo me lo pide y me lo permite, en ningun momento dejo de respetarte, cada cosa que sale de mi boca sale con todo el respeto del mundo y con la unica intension de darte placer, nada mas.

si en algun momento llega a incomodarte, parare y no lo volvere a hacer, tambien quiero que sepas que nunca te voy a obligar a hacer algo que no quieras si no quieres no se hace y listo, si necesitas tiempo, se espera, y si quieres se hace, asi de facil es.

me tomo esto muy en serio porque no quiero ser como tus exs, y faltarte al respeto y no respetar tu cuerpo, quiero que te sientas comoda con cada cosa que hago o diga, es eso nada mas.

Lo que voy a decir va a sonar raro pero a veces, entro en conciencia y me pregunto como llegamos aqui? como es que tengo novia, como es que tengo a la mejor novia del mundo? como es que yo merezco todo esto? como es que yo la merezco??

en serio es como que vuelvo al mundo real por unos segundos y todo es confuso porque si tu me haces viajar a otra Dimension, a otro universo a otro lugar donde estoy contigo y todo lo demas no importa solo existimos tu y yo.

a veces pienso que es la yo del pasado preguntandose como todo esto es posible si segun el ultimo novio que tuve "Sin mi tu vida sera una mierda" es irreal tenerte, es irreal que existas es irreal que seas mi novia MI NOVIA MI, MI FKN NOVIA MIA MI NOVIA DIOS SANTO... perdon eso fue un ligero ataque de amor.

el punto es que esa yo que soñaba con algun dia poder ser lesbiana de verdad poder tener una novia, poder decir pronombres femeninos poder decir "juntAs" y no "juntOs" wow (estoy "wow" rn en vida real tambien no es parte de la carta JAJAJA).

en fin el mayor regalo que la vida me pudo dar eso conocerte, el mejor regalo que la vida me pudo dar fue ponerte en mi camino, dejarme conocerte, gracias a dios que me destrozaron el Corazon quinientas veces, para ahora saber amar, para ahora poder respetar, para ahora poder darte lo que te mereces y mas.

pronto nos veremos, y podre por fin darte el tan esperado abrazo que me terminara de curar por completo, recuerdalo tu me sanas, tu me haces feliz, tu vales mas de lo que exiten palabras para expresar, eres mi droga, mi dopamina, mi todo, mi mundo, mi universo, eres mi ";" mi vida no funcionaba y estaba llena de errores porque eras el ";" que le faltaba a mi vida, porque tu siempre fuiste lo que necesite, lo que anhele, tu siempre fuiste la chica que aparecia en mis sueños, la chica que aunque solo fuera un sueño me hacia sentir paz por una noche, la chica que me dio fuerza y esperanza de que habia alguien esperando por mi, alguien esperando para darle a mi Corazon todo el amor que necesitaba.

porque tu no solo eres mi novia, eres mi amiga, mi mejor amiga, mi real, mi bro, mi confidente, mi compañera, mi Gwen.. la palabra amor es muy poco para decirte lo que siento por ti, por eso hago esto, para intentar expresar aunque sea 1% de lo que siento por ti.

a lo mejor no te puedo mandar los dulces que quieres, ni flores, ni regalos, pero intento enseñarte algo mas valioso mi alma, la abro para ti, para que puedas ver todo lo que siento, y es que una vida no es suficiente para estar contigo en general ninguna sera suficiente, y aunque suene fantasioso si mil veces muero y cambio de vida, mil veces te buscaria, mil veces te buscaria entre miles de personas entre miles de cuerpos, pero no me preocupa encontrarte se que sabre cuando lo habre hecho porque aunque te veas diferente lo que sentire por ti nunca se ira ni aunque mis recuerdos se borren, nunca nada lograra borrar el amor que siento por ti.

se que sabre que eres tu, se que eres tu por el resto de mi vida no quiero que sea nadie mas, prefiero quedarme sola por el resto de mi vida, se que eres tu, se que eres tu, con la que estare el resto de mi vida, no depende de mi pero ojala que asi sea.

si no eres tu no volvere a sentir amor nunca mas.

Bueno hasta aqui llega esta Minecarta entiendes? Mine-carta JAJAJA okey ya, gracias por darme este segundo mes a tu lado, gracias por todo lo que me das, por toda la felicidad que me das, por toda la paz, por todo, Gracias una vez mas Chica Perfecta, gracias por elegirme cada dia, Gracias por todo, Gracias por dejarme ser tu novia.

Te amo.

De: una lesbiana profundamente enamorada.
Para: la mejor persona que conoci en mi vida

Gracias Mia, gracias por todo.`;

export function Carta() {
  const t = useT();
  const go = useGame((s) => s.go);
  const { play } = useSounds();
  const [opened, setOpened] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showVoiceMessage, setShowVoiceMessage] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const openLetter = () => {
    play("open");
    setOpened(true);
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    const pct = max > 0 ? Math.min(100, Math.round((el.scrollTop / max) * 100)) : 0;
    setScrollProgress(pct);
  };

  return (
    <div className="mc-screen mc-panel">
      <div className="mc-header">
        <McButton size="sm" onClick={() => go("worlds")}>
          ← {t("common.back")}
        </McButton>
        <h2 className="mc-header-title">{t("worlds.carta")}</h2>
      </div>

      <div className="mc-screen-body">
        {!opened ? (
          // Sealed Letter
          <div className="mc-letter-stage">
            <div className="mc-letter-seal-wrapper" onClick={openLetter}>
              <div className="mc-letter-seal">
                <div className="mc-seal-wax">
                  <PixelIcon type="heart" size={6} />
                </div>
                <div className="mc-seal-shine" />
                <div className="mc-seal-glow" />
              </div>
              <p className="mc-seal-hint">{t("book.bookHint")}</p>
            </div>
          </div>
        ) : (
          // Letter Opened
          <>
            <div className="mc-letter-open">
              <div className="mc-letter-header-box">
                <div className="mc-letter-title">
                  <PixelIcon type="heart" size={4} />
                  <span>{t("book.bookTitle")}</span>
                  <PixelIcon type="heart" size={4} />
                </div>
                <p className="mc-letter-subtitle">{t("book.bookAuthor")}</p>
                <div className="mc-letter-progress-bar">
                  <div
                    className="mc-letter-progress-fill"
                    style={{ width: `${scrollProgress}%` }}
                  />
                </div>
              </div>

              <div
                className="mc-letter-scroll"
                ref={scrollRef}
                onScroll={handleScroll}
              >
                <div className="mc-letter-content">
                  {FULL_LETTER.split("\n").map((line, idx) => (
                    <p key={idx} className="mc-letter-line">
                      {line}
                    </p>
                  ))}
                </div>

                {/* Voice Message Button at Bottom */}
                <div
                  style={{
                    padding: "20px",
                    textAlign: "center",
                    borderTop: "2px solid #2a1408",
                    marginTop: "20px",
                  }}
                >
                  <McButton
                    onClick={() => setShowVoiceMessage(true)}
                    style={{ minWidth: "220px" }}
                  >
                    🎤 Escuchar mensaje
                  </McButton>
                </div>
              </div>
            </div>

            <VoiceMessageModal
              isOpen={showVoiceMessage}
              messageType="letter"
              onClose={() => setShowVoiceMessage(false)}
            />
          </>
        )}
      </div>
    </div>
  );
}
