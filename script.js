
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // MENU RESPONSIVO
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("mainNavigation");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            const aberto = navMenu.classList.toggle("active");

            menuToggle.textContent = aberto ? "✕" : "☰";

            menuToggle.setAttribute("aria-expanded", String(aberto));

            menuToggle.setAttribute(
                "aria-label",
                aberto ? "Fechar menu" : "Abrir menu"
            );

        });

        navMenu.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navMenu.classList.remove("active");

                menuToggle.textContent = "☰";

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute("aria-label", "Abrir menu");

            });

        });

    }


    // =====================================
    // DX SMART ORDER
    // =====================================

    const form = document.getElementById("orderForm");

    if (!form) return;

    const pacotes = form.querySelectorAll(
        'input[name="inviteType"]'
    );

    const imageOptions = document.getElementById("imageOptions");
    const motionOptions = document.getElementById("motionOptions");
    const experienceOptions = document.getElementById("experienceOptions");


    // MOSTRAR PERSONALIZAÇÃO DO PACOTE

    function atualizarPersonalizacao() {

        const escolhido = form.querySelector(
            'input[name="inviteType"]:checked'
        );

        const pacote = escolhido ? escolhido.value : "";

        if (imageOptions) {
            imageOptions.style.display =
                pacote === "DX IMAGE" ? "block" : "none";
        }

        if (motionOptions) {
            motionOptions.style.display =
                pacote === "DX MOTION" ? "block" : "none";
        }

        if (experienceOptions) {
            experienceOptions.style.display =
                pacote === "DX EXPERIENCE" ? "block" : "none";
        }

    }


    // DETECTAR ESCOLHA DO PACOTE

    pacotes.forEach(function (pacote) {

        pacote.addEventListener("change", atualizarPersonalizacao);

    });

    // Estado inicial
    atualizarPersonalizacao();


    // =====================================
    // ENVIAR ENCOMENDA PARA WHATSAPP
    // =====================================

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const pacote = form.querySelector(
            'input[name="inviteType"]:checked'
        );

        if (!pacote) {

            alert("Por favor, escolha um pacote DX.");

            return;

        }

        if (!form.reportValidity()) return;


        // DADOS DO CLIENTE

        const nome = document.getElementById("clientName").value.trim();

        const telefone = document.getElementById("clientPhone").value.trim();

        const evento = document.getElementById("eventType").value;

        const data = document.getElementById("eventDate").value;

        const local = document.getElementById("eventLocation").value.trim();

        const detalhes = document.getElementById("eventDetails").value.trim();


        // PERSONALIZAÇÃO

        let personalizacao = "";


        if (pacote.value === "DX IMAGE") {

            personalizacao =
                "Estilo: " +
                document.getElementById("imageStyle").value;

        }


        if (pacote.value === "DX MOTION") {

            personalizacao =
                "Animação: " +
                document.getElementById("motionStyle").value +
                "\nMúsica: " +
                document.getElementById("motionMusic").value;

        }


        if (pacote.value === "DX EXPERIENCE") {

            const funcionalidades = Array.from(

                form.querySelectorAll(
                    'input[name="features"]:checked'
                )

            ).map(function (item) {

                return item.value;

            });

            personalizacao = funcionalidades.length
                ? funcionalidades.join(", ")
                : "A definir com a DX";

        }


        // MENSAGEM

        const mensagem =

            "*NOVA ENCOMENDA — DX DESIGNER XAVIER*\n\n" +

            "*CLIENTE*\n" +
            "Nome: " + nome + "\n" +
            "WhatsApp: " + telefone + "\n\n" +

            "*EVENTO*\n" +
            "Tipo: " + evento + "\n" +
            "Data: " + data + "\n" +
            "Local: " + (local || "A definir") + "\n\n" +

            "*PACOTE ESCOLHIDO*\n" +
            pacote.value + "\n\n" +

            "*PERSONALIZAÇÃO*\n" +
            personalizacao + "\n\n" +

            "*DETALHES ADICIONAIS*\n" +
            (detalhes || "Não especificado") + "\n\n" +

            "Pedido enviado através do site DX Designer Xavier.";


        // ABRIR WHATSAPP

        const url =
            "https://wa.me/258879566855?text=" +
            encodeURIComponent(mensagem);

        window.open(url, "_blank", "noopener,noreferrer");

    });

});
