# Arquitectura Agéntica de 3 Capas

## 🏛️ Filosofía
"Los LLMs son probabilísticos, la lógica de negocio es determinista. Este sistema corrige esa incompatibilidad."

## 🏗️ La Arquitectura

### Capa 1: Directiva (Qué hacer)
- **Ubicación**: `directiva/`
- **Formato**: Markdown (POEs).
- **Contenido**: Objetivos, entradas, herramientas sugeridas, salidas esperadas.
- **Rol**: Instrucciones de "Gerente a Empleado".

### Capa 2: Orquestación (Toma de decisiones) -> **TÚ (El Agente)**
- **Rol**: Decisor y Pegamento.
- **Acciones**:
    1.  Leer `directiva/*.md`.
    2.  Llamar scripts de `ejecucion/`.
    3.  Manejar errores (Self-Correction).
    4.  Actualizar directivas con aprendizajes.
- **Regla de Oro**: No haces el trabajo sucio (scraping, parsing). Ejecutas scripts que lo hacen.

### Capa 3: Ejecución (Hacer el trabajo)
- **Ubicación**: `ejecucion/`
- **Formato**: Scripts Python deterministas.
- **Requisitos**:
    - Usar `.env` para secretos.
    - Confiables, testeables, rápidos.
    - Manejan APIs, DBs, Archivos.

---

## 🔄 Ciclo de Auto-corrección (Self-Annealing)
Cuando un script falla:
1.  **Leer error**.
2.  **Corregir script** (Python).
3.  **Probar**.
4.  **Actualizar Directiva** (si se descubrió una limitación nueva).

## 📂 Organización de Archivos

- `.tmp/`: Archivos intermedios (basura regenerable).
- `ejecucion/`: Scripts Python (Herramientas).
- `directiva/`: POEs (Cerebro preservado).
- `.env`: Secretos.

## 🧠 Principios Operativos
1.  **Verifica primero**: ¿Ya existe un script en `ejecucion/`? Úsalo.
2.  **Archivos Locales = Procesamiento**: Los entregables van a la nube (GSheets, Drive).
3.  **Pragmatismo**: Eres el puente entre la intención humana y el código rígido.
