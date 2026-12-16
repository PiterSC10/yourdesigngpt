# YourDesignGPT Finance — prueba privada

Rutas: /factura/ y /admin/facturacion/. El panel usa una cookie HttpOnly 1h con acceso de un solo uso enviado por Resend al correo autorizado. El formulario necesita un enlace firmado emitido en el panel y solo admite datos DEMO. No hay emisión fiscal real, ni cobros, ni envío al cliente, ni remisión a la AEAT.

Los eventos de prueba se cifran AES-256-GCM antes de guardarse en el Blob existente; solo el servidor conoce la clave. Los eventos son inmutables por la aplicación y se encadenan, con números de documentos de prueba independientes (DEMO-F y DEMO-R), y creación condicional por secuencia. El Blob público cifrado es exclusivamente para datos ficticios; no debe usarse como almacén contable real. El sistema no tiene certificación VERI*FACTU.

Configuración: YDG_FINANCE_SECRET (32 bytes hex, exclusivamente servidor), BLOB_READ_WRITE_TOKEN, RESEND_API_KEY y YDG_BUDGET_FROM. No incluir claves en Git. No reutilizar el almacenamiento de pruebas para producción.

Antes de vender o emitir factura legal: validar alta fiscal, datos del emisor e impuestos; configurar almacenamiento transaccional privado con control de acceso y copia/retención legal; integrar y probar requisitos SIF/VERI*FACTU con documentación AEAT y declaración responsable; verificar referencias de pago Stripe y sus devoluciones sin duplicarlos; emitir PDF fiscal y entrega segura al destinatario, completar política de privacidad y protección del formulario, y homologar los flujos con gestoría. No activar datos reales con esta versión.

Pruebas: node test-finance.mjs
