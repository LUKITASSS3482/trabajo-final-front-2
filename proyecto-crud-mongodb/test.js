
async function testAPI() {
  console.log('➡️ Registrando usuario...');
  try {
    const res = await fetch('http://localhost:4000/api/users/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre: 'Lucas', email: 'lucas@test.com', password: '123456' })
    });
    const data = await res.json();
    if (res.ok) console.log('✅ Usuario registrado correctamente:', data);
    else console.log('❌ Error al registrar:', data);
  } catch (error) {
    console.error('❌ Error en test API:', error);
  }
}

testAPI();
