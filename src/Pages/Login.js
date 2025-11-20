import React, { useState } from "react";
import Header from "../Components/Header";

export default function Login({ onNavigate, onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username && password) {
      if (onLogin) onLogin(username);
      onNavigate("dashboard");
    }
  };

  return React.createElement(
    "div",
    { className: "min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50" },

    // Header
    React.createElement(Header, { title: "Acceso al Sistema" }),

    // Contenedor central
    React.createElement(
      "div",
      { className: "flex items-center justify-center px-4 py-16" },

      React.createElement(
        "div",
        { className: "bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-md w-full" },

        // Logo
        React.createElement(
          "div",
          { className: "text-center mb-8" },
          React.createElement(
            "div",
            {
              className:
                "w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center text-white font-bold text-3xl mx-auto mb-4",
            },
            "A"
          ),
          React.createElement(
            "h2",
            { className: "text-3xl font-bold text-gray-900 mb-2" },
            "Control de Acceso"
          ),
          React.createElement(
            "p",
            { className: "text-gray-600" },
            "Ingresa tus credenciales para continuar"
          )
        ),

        // Formulario
        React.createElement(
          "form",
          { onSubmit: handleSubmit, className: "space-y-6" },

          // Usuario
          React.createElement(
            "div",
            null,
            React.createElement(
              "label",
              { className: "block text-sm font-semibold text-gray-700 mb-2" },
              "RUT o Usuario"
            ),
            React.createElement("input", {
              type: "text",
              value: username,
              onChange: (e) => setUsername(e.target.value),
              placeholder: "12.345.678-9",
              required: true,
              className:
                "w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition",
            })
          ),

          // Contraseña
          React.createElement(
            "div",
            null,
            React.createElement(
              "label",
              { className: "block text-sm font-semibold text-gray-700 mb-2" },
              "Contraseña"
            ),
            React.createElement("input", {
              type: "password",
              value: password,
              onChange: (e) => setPassword(e.target.value),
              placeholder: "••••••••",
              required: true,
              className:
                "w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition",
            })
          ),

          // Extras
          React.createElement(
            "div",
            { className: "flex items-center justify-between text-sm" },
            React.createElement(
              "label",
              { className: "flex items-center gap-2 cursor-pointer" },
              React.createElement("input", {
                type: "checkbox",
                className: "w-4 h-4 text-emerald-600 rounded",
              }),
              React.createElement("span", { className: "text-gray-600" }, "Recordarme")
            ),
            React.createElement(
              "a",
              { href: "#", className: "text-emerald-600 hover:text-emerald-700 font-semibold" },
              "¿Olvidaste tu contraseña?"
            )
          ),

          // Botón login
          React.createElement(
            "button",
            {
              type: "submit",
              className:
                "w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition",
            },
            "Ingresar"
          )
        ),

        // Divisor "O ingresar con"
        React.createElement(
          "div",
          { className: "mt-8 text-center" },

          React.createElement(
            "div",
            { className: "relative mb-6" },
            React.createElement(
              "div",
              { className: "absolute inset-0 flex items-center" },
              React.createElement("div", { className: "w-full border-t border-gray-200" })
            ),
            React.createElement(
              "div",
              { className: "relative flex justify-center text-sm" },
              React.createElement(
                "span",
                { className: "px-4 bg-white text-gray-500" },
                "O ingresar con"
              )
            )
          ),

          // Botón ClaveÚnica
          React.createElement(
            "button",
            {
              onClick: () => {
                if (onLogin) onLogin("Usuario ClaveÚnica");
                onNavigate("dashboard");
              },
              className:
                "w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:shadow-lg transition flex items-center justify-center gap-3",
            },
            React.createElement("span", { className: "text-2xl" }, "🔐"),
            "ClaveÚnica"
          )
        ),

        // Términos
        React.createElement(
          "div",
          { className: "text-center text-sm text-gray-500 mt-6" },
          "Al continuar aceptas nuestros ",
          React.createElement(
            "a",
            { href: "#", className: "text-emerald-600" },
            "términos y condiciones"
          ),
          "."
        ),

        // Botón volver
        React.createElement(
          "button",
          {
            onClick: () => onNavigate("landing"),
            className: "w-full mt-6 text-gray-600 hover:text-gray-900 transition",
          },
          "← Volver al inicio"
        )
      )
    )
  );
}
