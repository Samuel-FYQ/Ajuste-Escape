document.addEventListener("DOMContentLoaded", () => {

  const niveles = [
    { ecuacion: "____ H₂ + ____ O₂ → ____ H₂O", sol: [2,1,2] },
    { ecuacion: "____ N₂ + ____ H₂ → ____ NH₃", sol: [1,3,2] },
    { ecuacion: "____ Fe + ____ O₂ → ____ Fe₂O₃", sol: [4,3,2] },
    { ecuacion: "____ SO₂ + ____ O₂ → ____ SO₃", sol: [2,1,2] },
    { ecuacion: "____ CH₄ + ____ O₂ → ____ CO₂ + ____ H₂O", sol: [1,2,1,2] },
    { ecuacion: "____ KClO₃ → ____ KCl + ____ O₂", sol: [2,2,3] },
    { ecuacion: "____ Al + ____ S → ____ Al₂S₃", sol: [2,3,1] },
    { ecuacion: "____ C₂H₆ + ____ O₂ → ____ CO₂ + ____ H₂O", sol: [2,7,4,6] }
  ];

  let nivel = 0;

  const nivelTexto = document.getElementById("nivelTexto");
  const reactivo = document.getElementById("reactivo");
  const inputs = document.getElementById("inputs");
  const mensaje = document.getElementById("mensaje");
  const final = document.getElementById("final");

  function cargarNivel() {
    const n = niveles[nivel];
    nivelTexto.textContent = `Candado ${nivel + 1} de 8`;
    reactivo.textContent = n.ecuacion;

    inputs.innerHTML = "";
    n.sol.forEach((_, i) => {
      const inp = document.createElement("input");
      inp.type = "number";
      inp.min = "1";
      inp.id = `coef${i}`;
      inputs.appendChild(inp);
    });

    mensaje.textContent = "";
  }

  cargarNivel();

  document.getElementById("boton").addEventListener("click", () => {
    const sol = niveles[nivel].sol;
    const valores = sol.map((_, i) => Number(document.getElementById(`coef${i}`).value));

    const correcto = valores.every((v, i) => v === sol[i]);

    if (!correcto) {
      mensaje.textContent = "✘ Incorrecto";
      mensaje.className = "mensaje error";
      return;
    }

    mensaje.textContent = "✔ Correcto";
    mensaje.className = "mensaje ok";

    nivel++;

    if (nivel < niveles.length) {
      setTimeout(cargarNivel, 900);
    } else {
      final.innerHTML = `
        <h2>¡Enhorabuena, habéis desbloqueado la caja fuerte!</h2>
        <p class="codigo-final">Habéis completado las 8 reacciones químicas.</p>
        <p class="codigo-final">El <strong>segundo dígito</strong> del candado real es:
          <span style="font-size: 2rem; color:#4ade80;">4</span>
        </p>

        <button id="irFormulario" class="boton" style="margin-top:1.5rem;">
          Continuar a la siguiente fase
        </button>
      `;

      document.getElementById("irFormulario").addEventListener("click", () => {
        window.location.href = "https://forms.gle/wuL6w26HGrFcLAQe9";
      });

      final.classList.remove("oculto");
    }
  });

});
