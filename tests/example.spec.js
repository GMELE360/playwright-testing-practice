import { test, expect } from '@playwright/test';
import { createEvidenceDirectory } from '../utils/evidence.js';
import path from 'path';

//const { test, expect } = require('@playwright/test');

test('Prueba_1_Login_completo', async ({ page }) => 
  {

   const evidenceDir = await createEvidenceDirectory('Prueba_1_Login_completo');
   await page.goto('https://www.saucedemo.com/');

// test 1: Prueba exitosa de login
//Enter username and password
   await page.locator('[placeholder="Username"]').fill('standard_user');
   await page.locator('[placeholder="Password"]').fill('secret_sauce');
   await page.screenshot({ path: path.join(evidenceDir,'01-login.png')});

  //step 4: Click en Login button

   await page.locator('#login-button').click();
  
   await page.screenshot({ path: path.join(evidenceDir, '02-products.png')});


   await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');   

   await expect(page.locator('.title')).toHaveText('Products');

   await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').first().click();
  
   await page.screenshot({ path: path.join(evidenceDir, '03-products.png') });

   await page.locator('.shopping_cart_link').click();
  
   await page.screenshot({ path: path.join(evidenceDir, '04-products.png') });

   await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Bolt T-Shirt');

   await page.locator('[data-test="checkout"]').click();

   await page.screenshot({ path: path.join(evidenceDir, '05-products.png') });


   await page.locator('[data-test="firstName"]').fill('John');
   await page.locator('[data-test="lastName"]').fill('Doe');
   await page.locator('[data-test="postalCode"]').fill('12345');

   await page.screenshot({ path: path.join(evidenceDir, '06-products.png') });


   await page.locator('[data-test="continue"]').click();

   await page.screenshot({ path: path.join(evidenceDir, '07-products.png') });


   await page.locator('[data-test="finish"]').click();

   await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');

   await page.screenshot({ path: path.join(evidenceDir, '08-products.png') });

  //await expect(page.locator('.complete-header')).toHaveText('THANK YOU FOR YOUR ORDER');
 // await expect(page.locator('.complete-header')).toHaveText('THANK YOU FOR YOUR ORDER');

  //await page.locator('[data-test="generate-pdf-order"]').click();

  await page.locator('[data-test="back-to-products"]').click();

  await page.screenshot({ path: path.join(evidenceDir, '09-products.png') });

  //await expect(page.locator('.complete-header')).toHaveText('THANK YOU FOR YOUR ORDER');


});


 // await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

// Prueba 2- Prueba de cerrar sesión (Logout): 
test('Prueba_2_Cerrar_Sesion', async ({ page }) => {
  const evidenceDir = await createEvidenceDirectory('Prueba_2_Logout');

  await page.goto('https://www.saucedemo.com/');
  await expect(page.locator('#login-button')).toBeVisible();
  await page.locator('[placeholder="Username"]').fill('standard_user');
  await page.locator('[placeholder="Password"]').fill('secret_sauce');

  await page.screenshot({ path: path.join(evidenceDir, 'Login.png') });

  await page.locator('#login-button').click();

  await page.locator('#react-burger-menu-btn').click();

  await page.screenshot({ path: path.join(evidenceDir, 'Cerrar_Sesion1.png') });

  await page.locator('#logout_sidebar_link').click();

  await page.screenshot({ path: path.join(evidenceDir, 'Cerrar_Sesion2.png') });
  

});


//Prueba 3- Prueba de realizar inicio de sesión fallida:
test('Prueba_3_Login_Failed', async ({ page }) => 
  {
    const evidenceDir = await createEvidenceDirectory('Prueba_3_Login_Failed');
    
    await page.goto('https://www.saucedemo.com/');

    await page.locator('[placeholder="Username"]').fill('locked_out_user');
    await page.locator('[placeholder="Password"]').fill('secret_sauce');
    await page.screenshot({ path: path.join(evidenceDir, 'Login_UserFallido1.png') });

    await page.locator('#login-button').click();
    await page.screenshot({ path: path.join(evidenceDir, 'Login_UserFallido2.png') });
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Sorry, this user has been locked out.');

  
  }) ;


// Prueba 4- Prueba de realizar inicio de sesión fallida con usuario y contraseña incorrectos:

test('Prueba_4_Login_Failed', async ({ page }) => {
  const evidenceDir = await createEvidenceDirectory('Prueba_4_Login_Failed');

  await page.goto('https://www.saucedemo.com/');
  await page.locator('[placeholder="Username"]').fill('standard_user');
  await page.locator('[placeholder="Password"]').fill('contraseña_incorrecta');
  
  await page.screenshot({ path: path.join(evidenceDir, 'Login_passwordFallido1.png') });

  await page.locator('#login-button').click();
  await page.screenshot({ path: path.join(evidenceDir, 'Login_passwordFallido2.png') });

  await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');

});



// Prueba 5- Prueba de realizar el flujo seleccionando diferentes articulos y luego eliminándolos del carrito de compras:

test('Prueba_5_Flujo_Compras', async ({ page }) => {
  const evidenceDir = await createEvidenceDirectory('Prueba_5_Flujo_Compras');

  await page.goto('https://www.saucedemo.com/');

  await page.locator('[placeholder="Username"]').fill('standard_user');
  await page.locator('[placeholder="Password"]').fill('secret_sauce');

  await page.screenshot({ path: path.join(evidenceDir, 'login.png') });

  await page.locator('#login-button').click();


  // Seleccionar diferentes articulos y agregarlos al carrito de compras
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').first().click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').first().click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').first().click(); 
  await page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]').first().click();
  await page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').first().click();
  await page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').first().click();


  await page.screenshot({ path: path.join(evidenceDir, 'Productsseleccionados.png') });

  await expect(page.locator('.shopping_cart_badge')).toHaveText('6');



  // Eliminar los productos del carrito de compras

  await page.locator('[data-test="remove-sauce-labs-backpack"]').first().click();
  await page.locator('[data-test="remove-sauce-labs-bike-light"]').first().click();
  await page.locator('[data-test="remove-sauce-labs-bolt-t-shirt"]').first().click();
  await page.locator('[data-test="remove-sauce-labs-fleece-jacket"]').first().click();
  await page.locator('[data-test="remove-sauce-labs-onesie"]').first().click();
  await page.locator('[data-test="remove-test.allthethings()-t-shirt-(red)"]').first().click();

  // Tomar una captura de pantalla después de eliminar los productos del carrito de compras

  await page.screenshot({ path: path.join(evidenceDir, 'Productoseliminados.png') });
  await expect(page.locator('.shopping_cart_badge')).toHaveCount(0); // Verificar que no haya productos en el carrito de compras
  await page.locator('.shopping_cart_link').click();
  await page.screenshot({ path: path.join(evidenceDir, 'carrito.png') });

  await expect(page.locator('.cart_item')).toHaveCount(0); // Verificar que no haya productos en el carrito de compras

});

//Prueba 6- Prueba de flujo completo con varios productos seleccionados

test('Prueba_6_Flujo_Compras', async ({ page }) => {
  const evidenceDir = await createEvidenceDirectory('Prueba_6_Flujo_Compras');
  
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[placeholder="Username"]').fill('standard_user');
  await page.locator('[placeholder="Password"]').fill('secret_sauce');

  await page.locator('#login-button').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').first().click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').first().click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').first().click(); 
  await page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]').first().click();
  await page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').first().click();
  await page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').first().click();



  await page.screenshot({ path: path.join(evidenceDir, 'Productsseleccionados.png') });

  await expect(page.locator('.shopping_cart_badge')).toHaveText('6');

  //sin ingresar datos de envío, intentar continuar con el flujo de compras

  await page.locator('.shopping_cart_link').click();
  await page.screenshot({ path: path.join(evidenceDir, 'Checkout_Carrito.png') });

    await expect(page.locator('.cart_item')).toHaveCount(6);// Verificar que haya 6 productos en el carrito de compras


  await page.locator('[data-test="checkout"]').click();
  await page.screenshot({ path: path.join(evidenceDir, 'Checkout_Info.png') });

  // Ingresar información de envío

  await page.locator('[data-test="firstName"]').fill('Melissa');
  await page.locator('[data-test="lastName"]').fill('Aguilar');
  await page.locator('[data-test="postalCode"]').fill('20929');

  await page.screenshot({ path: path.join(evidenceDir, 'Checkout_Info.png') });

  await page.locator('[data-test="continue"]').click();

  await page.screenshot({ path: path.join(evidenceDir, 'Checkout_Continue.png') });


  await page.locator('[data-test="finish"]').click();

  await page.locator('.complete-header').waitFor({ state: 'visible' }); // Esperar a que el elemento esté visible
  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');

  await page.locator('[data-test="back-to-products"]').click();

  await page.screenshot({ path: path.join(evidenceDir, 'Back_to_Products.png') });




});

  //await page.pause();


