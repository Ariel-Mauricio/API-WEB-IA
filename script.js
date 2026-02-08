<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Panel del Usuario - Historial Clínico</title>
    <!-- Bootstrap CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="{{ asset('css/style.css') }}">
    <script src="https://kit.fontawesome.com/a076d05399.js" crossorigin="anonymous"></script>
    <style>
        body {
            background-color: #f0f4ff;
            font-family: 'Roboto', sans-serif;
        }

        .navbar {
            background-color: #1a237e;
        }

        .navbar a {
            color: white;
            text-decoration: none;
        }

        .navbar a:hover {
            color: #bbdefb;
        }

        .content {
            padding: 20px;
        }

        .card-header {
            background-color: #3949ab;
            color: white;
        }

        .badge {
            font-weight: bold;
        }

        .beneficios .card {
            transition: transform 0.3s ease;
        }

        .beneficios .card:hover {
            transform: scale(1.05);
        }

        .chatbot-toggler {
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 1000;
            width: 70px;
            height: 70px;
            padding: 0;
            border: none;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 50%;
            cursor: pointer;
            box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            font-size: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: bold;
        }

        .chatbot-toggler:hover {
            transform: scale(1.15);
            box-shadow: 0 12px 28px rgba(102, 126, 234, 0.5);
        }

        .chatbot-toggler:active {
            transform: scale(0.95);
        }

        .chatbot {
            display: none;
            flex-direction: column;
            position: fixed;
            bottom: 100px;
            right: 20px;
            width: 420px;
            max-height: 600px;
            z-index: 1000;
            background: white;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            animation: slideUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
            overflow: hidden;
        }

        @media (max-width: 500px) {
            .chatbot {
                width: calc(100vw - 20px);
                max-height: 70vh;
                right: 10px;
                bottom: 90px;
            }
        }

        @keyframes slideUp {
            from {
                opacity: 0;
                transform: translateY(40px) scale(0.95);
            }
            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }

        .chatbox {
            flex: 1;
            overflow-y: auto;
            padding: 20px;
            background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
            display: flex;
            flex-direction: column;
            gap: 12px;
        }

        .chatbox::-webkit-scrollbar {
            width: 8px;
        }

        .chatbox::-webkit-scrollbar-track {
            background: transparent;
        }

        .chatbox::-webkit-scrollbar-thumb {
            background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
            border-radius: 10px;
        }

        .chatbox::-webkit-scrollbar-thumb:hover {
            background: linear-gradient(180deg, #764ba2 0%, #667eea 100%);
        }

        .chatbox .chat {
            display: flex;
            margin-bottom: 0;
            animation: fadeInMsg 0.4s ease-out;
        }

        @keyframes fadeInMsg {
            from {
                opacity: 0;
                transform: translateY(15px) scale(0.9);
            }
            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }

        .chatbox .chat p {
            margin: 0;
            padding: 13px 16px;
            border-radius: 18px;
            max-width: 80%;
            word-wrap: break-word;
            font-size: 15px;
            line-height: 1.5;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .chatbox .chat.outgoing {
            justify-content: flex-end;
        }

        .chatbox .chat.outgoing p {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border-bottom-right-radius: 4px;
            box-shadow: 0 4px 12px rgba(102, 126, 234, 0.25);
        }

        .chatbox .chat.incoming {
            justify-content: flex-start;
        }

        .chatbox .chat.incoming p {
            background-color: white;
            color: #333;
            border-bottom-left-radius: 4px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .chat-input {
            border-top: none;
            background: white;
            border-bottom-left-radius: 20px;
            border-bottom-right-radius: 20px;
            padding: 16px !important;
            border-top: 1px solid #e0e0e0;
        }

        .chat-input textarea {
            resize: none;
            border: 1.5px solid #e0e0e0;
            border-radius: 12px;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            transition: all 0.2s ease;
            padding: 10px 14px;
            font-size: 15px;
        }

        .chat-input textarea:focus {
            border-color: #667eea;
            box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
            outline: none;
        }

        .chat-input textarea::placeholder {
            color: #999;
        }

        #send-btn {
            border-radius: 10px;
            font-size: 14px;
            font-weight: 600;
            transition: all 0.2s ease;
            border: none;
            padding: 10px 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            cursor: pointer;
        }

        #send-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 16px rgba(102, 126, 234, 0.4);
        }

        #send-btn:active {
            transform: translateY(0);
        }

        #send-btn:disabled {
            opacity: 0.6;
            cursor: not-allowed;
        }

        .typing-indicator {
            display: flex;
            align-items: center;
            gap: 6px;
        }

        .typing-indicator span {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            animation: typing 1.4s infinite;
        }

        .typing-indicator span:nth-child(2) {
            animation-delay: 0.2s;
        }

        .typing-indicator span:nth-child(3) {
            animation-delay: 0.4s;
        }

        @keyframes typing {
            0%, 60%, 100% {
                opacity: 0.4;
                transform: translateY(0);
            }
            30% {
                opacity: 1;
                transform: translateY(-12px);
            }
        }
    </style>
</head>
<body>
    <!-- Navbar -->
    <nav class="navbar navbar-expand-lg navbar-dark">
        <div class="container-fluid">
            <a class="navbar-brand" href="#"><i class="fas fa-user-md"></i> Panel del Usuario 🩺</a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav ms-auto">
                    <li class="nav-item">
                        <a class="nav-link" href="#"><i class="fas fa-user"></i> Mi Perfil</a>
                    </li>
                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                            <i class="fas fa-folder"></i> Opciones
                        </a>
                        <ul class="dropdown-menu" aria-labelledby="navbarDropdown">
                            <li><a class="dropdown-item" href="#">Recetas</a></li>
                            <li><a class="dropdown-item" href="#">Diagnóstico</a></li>
                            <li><a class="dropdown-item" href="#">Citas</a></li>
                        </ul>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#paga"><i class="fas fa-star"></i> Modo GOLDEN</a>
                    </li>
                    <li class="nav-item">
                        <form action="{{ route('logout') }}" method="POST" class="d-inline">
                            @csrf
                            <button type="submit" class="btn btn-danger">Cerrar Sesión</button>
                        </form>
                    </li>
                </ul>
            </div>
        </div>
    </nav>

    <!-- Main content -->
    <div class="content">
        <h2 class="mb-4">Panel del Usuario - Historial Clínico</h2>

        <!-- Información General -->
        <div class="row mb-4">
            <div class="col-md-6 mb-3">
                <div class="card">
                    <div class="card-header">
                        Historial Clínico
                    </div>
                    <div class="card-body">
                        <ul class="list-group">
                            <li class="list-group-item d-flex justify-content-between align-items-center">
                                Última Consulta
                                <span class="badge bg-primary rounded-pill">15/09/2024</span>
                            </li>
                            <li class="list-group-item d-flex justify-content-between align-items-center">
                                Diagnóstico
                                <span class="badge bg-success rounded-pill">Hipertensión</span>
                            </li>
                            <li class="list-group-item d-flex justify-content-between align-items-center">
                                Tratamiento Actual
                                <span class="badge bg-info rounded-pill">Medicamentos Diarios</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="col-md-6 mb-3">
                <div class="card">
                    <div class="card-header">
                        Próxima Cita
                    </div>
                    <div class="card-body">
                        <p><strong>Fecha:</strong> {{ $appointment->date ?? 'Sin asignar' }}</p>
                        <p><strong>Hora:</strong> {{ $appointment->time ?? 'Sin asignar' }}</p>
                        <p><strong>Médico:</strong> {{ $doctor->name ?? 'Sin asignar' }}</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Agendar Cita -->
        <div class="row mb-4">
            <div class="col-md-12 mb-3">
                <div class="card">
                    <div class="card-header">
                        Agendar Cita
                    </div>
                    <div class="card-body">
                        <form action="{{ route('appointments.create') }}" method="POST">
                            @csrf
                            <input name="doctor_id" type="hidden" value="{{ $doctor->id ?? '' }}"/>
                            <div class="mb-3">
                                <label for="appointment_time" class="form-label">Selecciona Fecha y Hora:</label>
                                <input type="datetime-local" class="form-control" name="appointment_time" required>
                            </div>
                            <button type="submit" class="btn btn-primary">Agendar Cita</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>

        <!-- Beneficios Golden -->
        <div class="row beneficios">
            <div class="col-md-4 mb-3">
                <div class="card">
                    <div class="card-header">
                        Beneficios del Plan Golden 🌟
                    </div>
                    <div class="card-body">
                        <h5 class="card-title">📞 Contacto Directo con tu Doctor</h5>
                        <p class="card-text">Envía y recibe mensajes directos de tu médico asignado.</p>
                    </div>
                </div>
            </div>
            <div class="col-md-4 mb-3">
                <div class="card">
                    <div class="card-header">
                        Beneficios del Plan Golden 🌟
                    </div>
                    <div class="card-body">
                        <h5 class="card-title">🤖 IA Dedicada</h5>
                        <p class="card-text">Beneficios exclusivos en tratamientos y diagnósticos.</p>
                    </div>
                </div>
            </div>
            <div class="col-md-4 mb-3">
                <div class="card">
                    <div class="card-header">
                        Beneficios del Plan Golden 🌟
                    </div>
                    <div class="card-body">
                        <h5 class="card-title">📅 Actualización Semanal</h5>
                        <p class="card-text">Recibe informes detallados de tu progreso semanalmente.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Botón para abrir el chatbot -->
    <button class="chatbot-toggler" title="Abre el chat con IA">💬</button>

    <!-- Contenedor del chatbot -->
    <div class="chatbot">
        <header style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 18px; display: flex; justify-content: space-between; align-items: center; border-radius: 20px 20px 0 0;">
            <h2 style="color: white; font-size: 18px; font-weight: 700; margin: 0; letter-spacing: -0.5px;">🤖 Asistente IA</h2>
            <button class="close-btn" style="background: none; border: none; color: white; font-size: 28px; padding: 0; cursor: pointer; transition: transform 0.2s;">✕</button>
        </header>
        <ul class="chatbox list-unstyled">
            <!-- Aquí se mostrarán los mensajes -->
        </ul>
        <div class="chat-input">
            <div style="display: flex; gap: 10px; align-items: flex-end;">
                <textarea id="message-input" placeholder="Escribe tu pregunta aquí..." required style="flex: 1; max-height: 100px; font-size: 15px;"></textarea>
                <button id="send-btn">Enviar</button>
            </div>
        </div>
    </div>

    <!-- Bootstrap JS -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.bundle.min.js"></script>
    <script>
        document.addEventListener('DOMContentLoaded', () => {
            const sendBtn = document.getElementById('send-btn');
            const chatbox = document.querySelector('.chatbox');
            const chatbotToggler = document.querySelector('.chatbot-toggler');
            const chatbot = document.querySelector('.chatbot');
            const closeBtn = document.querySelector('.close-btn');
            const messageInput = document.getElementById('message-input');

            chatbotToggler.addEventListener('click', () => {
                chatbot.style.display = 'flex';
                messageInput.focus();
                chatbox.scrollTop = chatbox.scrollHeight;
            });

            closeBtn.addEventListener('click', () => {
                chatbot.style.display = 'none';
            });

            sendBtn.addEventListener('click', () => {
                const message = messageInput.value.trim();
                if (message) {
                    addMessageToChatbox(message, 'outgoing');
                    sendMessageToChatbot(message);
                    messageInput.value = '';
                }
            });

            // Enviar mensaje al presionar Enter (pero no Shift+Enter)
            messageInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    const message = messageInput.value.trim();
                    if (message) {
                        addMessageToChatbox(message, 'outgoing');
                        sendMessageToChatbot(message);
                        messageInput.value = '';
                    }
                }
            });

            function addMessageToChatbox(message, type) {
                const messageElement = document.createElement('li');
                messageElement.classList.add('chat', type);
                
                if (message === "Pensando..." && type === 'incoming') {
                    messageElement.innerHTML = `<p><div class="typing-indicator"><span></span><span></span><span></span></div></p>`;
                    messageElement.id = 'typing-indicator';
                } else {
                    messageElement.innerHTML = `<p>${escapeHtml(message)}</p>`;
                }
                
                chatbox.appendChild(messageElement);
                chatbox.scrollTop = chatbox.scrollHeight;
            }

            function removeTypingIndicator() {
                const typingIndicator = document.getElementById('typing-indicator');
                if (typingIndicator) {
                    typingIndicator.remove();
                }
            }

            function escapeHtml(text) {
                const div = document.createElement('div');
                div.textContent = text;
                return div.innerHTML;
            }

            function sendMessageToChatbot(message, isContinuation = false) {
                const data = JSON.stringify({
                    messages: [
                        {
                            role: 'user',
                            content: message
                        }
                    ],
                    web_access: false
                });

                const xhr = new XMLHttpRequest();
                xhr.withCredentials = true;
                sendBtn.disabled = true;

                xhr.addEventListener('readystatechange', function () {
                    if (this.readyState === this.DONE) {
                        removeTypingIndicator();
                        sendBtn.disabled = false;
                        if (this.status === 200) {
                            try {
                                const response = JSON.parse(this.responseText);
                                const botMessage = response.result && response.result.trim() ? response.result : "No se pudo obtener una respuesta. Intenta de nuevo.";
                                addMessageToChatbox(botMessage, 'incoming');
                            } catch (error) {
                                console.error('Error:', error);
                                addMessageToChatbox("❌ Error al procesar la respuesta. Intenta de nuevo.", 'incoming');
                            }
                        } else {
                            console.error('Status:', this.status, 'Response:', this.responseText);
                            addMessageToChatbox("❌ No se pudo conectar. Verifica tu conexión e intenta de nuevo.", 'incoming');
                        }
                    }
                });

                xhr.addEventListener('error', function() {
                    removeTypingIndicator();
                    sendBtn.disabled = false;
                    addMessageToChatbox("❌ Error de conexión. Intenta de nuevo.", 'incoming');
                });

                xhr.open('POST', 'https://chatgpt-42.p.rapidapi.com/gpt4o');
                xhr.setRequestHeader('x-rapidapi-key', '020819c76cmshf60642a22f621e3p1bbbfbjsndc0a56de8e97');
                xhr.setRequestHeader('x-rapidapi-host', 'chatgpt-42.p.rapidapi.com');
                xhr.setRequestHeader('Content-Type', 'application/json');

                xhr.send(data);

                addMessageToChatbox("Pensando...", 'incoming');
            }
        });
    </script>
</body>
</html>