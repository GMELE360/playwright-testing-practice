# Práctica de Automatización de Pruebas con Playwright

## 1. Descripción

Esta práctica tiene como objetivo aplicar y fortalecer conocimientos de automatización de pruebas utilizando Playwright con JavaScript.

Las pruebas se realizan sobre el sitio web de demostración SauceDemo, una aplicación utilizada para practicar la validación de funcionalidades de comercio electrónico.

## 2. Tecnologías utilizadas

- JavaScript
- Node.js
- Playwright
- Visual Studio Code

## 3. Escenarios de prueba

Se desarrollaron seis escenarios de prueba:

| N.º | Escenario | Descripción |
|---|---|---|
| 1 | Inicio de sesión y compra | Validar el acceso exitoso y completar una compra. |
| 2 | Cierre de sesión | Validar la funcionalidad de cierre de sesión. |
| 3 | Usuario bloqueado | Verificar el mensaje de error al intentar ingresar con un usuario bloqueado. |
| 4 | Contraseña incorrecta | Validar el comportamiento ante una contraseña inválida. |
| 5 | Gestión del carrito | Agregar y eliminar productos del carrito de compras. |
| 6 | Compra de múltiples productos | Validar el proceso de compra con varios productos. |

## 4. Conceptos de automatización aplicados

- Pruebas funcionales.
- Pruebas End-to-End (E2E).
- Uso de localizadores.
- Validaciones mediante assertions.
- Interacción con elementos de la interfaz.
- Captura de evidencias mediante screenshots.

## 5. Ejecución de las pruebas

Instalar las dependencias:

```bash
npm install
```

Instalar los navegadores de Playwright:

```bash
npx playwright install
```

Ejecutar las pruebas:

```bash
npx playwright test
```

Visualizar el reporte HTML:

```bash
npx playwright show-report
```

## 6. Estado de la práctica

Los seis escenarios implementados fueron ejecutados satisfactoriamente en el entorno local.

Esta práctica forma parte de mi proceso de aprendizaje y fortalecimiento de habilidades en QA Automation.

## 7. Sitio utilizado para las pruebas

[SauceDemo](https://www.saucedemo.com/)

## 8. Autora

Práctica desarrollada como parte de mi formación en automatización de pruebas de software.