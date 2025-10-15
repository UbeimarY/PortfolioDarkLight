import React from "react";
import ThemeToggle from "../components/ThemeToggle";
import Card from "../components/Card";
import "./globals.css";

export default function Page(){
  return (
    <main className="container">
      <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
        <h1 className="h1">Mi Portfolio</h1>
        <div style={{display:"flex",gap:12,alignItems:"center"}}>
          <ThemeToggle />
        </div>
      </header>

      <section className="main-grid">
        {/* LEFT COLUMN */}
        <aside style={{display:"flex",flexDirection:"column",gap:20}}>
          <Card>
            <div className="avatar">
              <div className="avatar-inner">
                <span style={{fontSize:36}}>🙂</span>
              </div>
            </div>

            <div style={{marginTop:12}}>
              <h2 className="h2">Sunil Kumar</h2>
              <p className="p-muted" style={{marginTop:8}}>
                Self-taught logo/brand designer con +4 años creando marcas limpias y memorables.
              </p>

              <div className="tags" style={{marginTop:12}}>
                <span className="tag">🎮 Gaming</span>
                <span className="tag">🎬 Film Making</span>
                <span className="tag">✈️ Traveling</span>
              </div>
            </div>
          </Card>

          <div className="small-list">
            <div className="small-card">
              <h3 className="h2">Design Tools</h3>
              <div className="row" style={{marginTop:12,flexWrap:"wrap"}}>
                <div className="tag">Ai</div>
                <div className="tag">Ps</div>
                <div className="tag">Id</div>
                <div className="tag">Xd</div>
              </div>
            </div>

            <div className="small-card">
              <h3 className="h2">Editing Tools</h3>
              <div className="row" style={{marginTop:12}}>
                <div className="tag">Ae</div>
                <div className="tag">Pr</div>
                <div className="tag">DaVinci</div>
              </div>
            </div>

            <div className="small-card">
              <h3 className="h2">Languages</h3>
              <div className="row" style={{marginTop:12}}>
                <div className="tag">🇮🇳 Hindi</div>
                <div className="tag">🇬🇧 English</div>
                <div className="tag">🇪🇸 Español</div>
              </div>
            </div>
          </div>
        </aside>

        {/* RIGHT COLUMN */}
        <section>
          <div style={{display:"flex",flexDirection:"column",gap:20}}>
            <div className="right-grid">
              {/* Card 1 */}
              <Card>
                <div className="card-header">
                  <div>
                    <h3 className="card-title">Freelancer</h3>
                    <div className="card-sub">Logo/Brand Designer • 2021 - now</div>
                  </div>
                  <div className="date-pill">2021 - now</div>
                </div>

                <ul style={{marginTop:12,color:"var(--muted)",paddingLeft:18}}>
                  <li>Worked on diverse logo and brand identity projects.</li>
                  <li>Collaborated with clients from multiple countries.</li>
                  <li>Developed a versatile design skill set.</li>
                  <li>Adapted to unique challenges and requirements.</li>
                </ul>
              </Card>

              {/* Card 2 */}
              <Card>
                <div className="card-header">
                  <div>
                    <h3 className="card-title">Meetzed</h3>
                    <div className="card-sub">Graphic Designer • 2020 - 2021</div>
                  </div>
                  <div className="date-pill">2020 - 2021</div>
                </div>

                <ul style={{marginTop:12,color:"var(--muted)",paddingLeft:18}}>
                  <li>Supported Lead Designer on projects.</li>
                  <li>Crafted unique brand identities.</li>
                  <li>Tools: Illustrator, Photoshop & InDesign.</li>
                </ul>
              </Card>
            </div>

            {/* Education + Portfolio */}
            <div className="right-grid">
              <Card>
                <div style={{display:"flex",flexDirection:"column",gap:10}}>
                  <div className="card-header" style={{alignItems:"flex-start"}}>
                    <div>
                      <h3 className="card-title">High School</h3>
                      <div className="card-sub">Humanities - 2017</div>
                    </div>
                    <div className="date-pill">2017</div>
                  </div>

                  <div className="hr-thin" />

                  <div style={{marginTop:6}}>
                    <h3 className="card-title">Diploma</h3>
                    <div className="card-sub">Animation and Graphic Design - 2017-18</div>
                  </div>

                  <div className="hr-thin" />

                  <div style={{marginTop:6}}>
                    <h3 className="card-title">Graduation</h3>
                    <div className="card-sub">Bachelor of Fine Arts - 2017-21</div>
                  </div>
                </div>
              </Card>

              <Card>
                <div style={{display:"flex",flexDirection:"column"}}>
                  <div className="card-header" style={{alignItems:"center"}}>
                    <h3 className="card-title">Portfolio</h3>
                  </div>
                  <div className="portfolio-row" style={{marginTop:12}}>
                    <div className="portfolio-icon">Behance</div>
                    <div className="portfolio-icon">Instagram</div>
                    <div className="portfolio-icon">YouTube</div>
                    <div className="portfolio-icon">Dribbble</div>
                  </div>

                  <div className="hr-thin" />

                  <h3 className="card-title" style={{marginTop:8}}>Details</h3>
                  <div className="details-row">
                    <div className="small-item">👤 26 years</div>
                    <div className="small-item">✉️ iamsunilfreelancer.com</div>
                    <div className="small-item">📞 +91 9899052055</div>
                    <div className="small-item">🇮🇳 India</div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Extra big section (Servicios / Testimonios / Blog) */}
            <div className="card" style={{borderRadius:18}}>
              <h3 className="h2">Servicios</h3>
              <div style={{display:"flex",gap:12,flexWrap:"wrap",marginTop:12}}>
                <div className="tag">Brand Identity</div>
                <div className="tag">Logo Design</div>
                <div className="tag">Packaging</div>
                <div className="tag">Motion Design</div>
              </div>

              <div style={{height:18}} />

              <h3 className="h2">Testimonios</h3>
              <div style={{marginTop:10,color:"var(--muted)"}}>
                "Excelente trabajo, entregó más de lo esperado." — Cliente A
              </div>

              <div style={{height:18}} />

              <h3 className="h2">Blog / Casos</h3>
              <div style={{marginTop:10,color:"var(--muted)"}}>
                Publica aquí casos de estudio cortos — uno por tarjeta para mantener el grid limpio.
              </div>
            </div>
          </div>
        </section>
      </section>
    </main>
  )
}