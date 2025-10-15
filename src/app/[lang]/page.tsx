export default function LangPage({ params }: { params: { lang: string } }) {
  return (
    <main
      style={{
        color: "#fff",
        background: "#111",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
      }}
    >
      <h1>Language version: {params.lang}</h1>
      <p>Esta es una vista temporal para el idioma "{params.lang}".</p>
    </main>
  );
}