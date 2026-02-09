import { stripeService } from '@/features/billing/services/stripe.service';

/**
 * Página de Facturas (Server Component)
 * 
 * Al ser un Server Component, podemos llamar directamente al service
 * y generar la URL antes de enviar el HTML al cliente.
 */
export default async function InvoicePage() {
  // Simulamos que obtenemos el email del usuario de la sesión
  const SIMULATED_EMAIL = 'carlos.bouzas@bonzzay.com';
  
  let portalUrl = '';
  let error = '';

  try {
    portalUrl = await stripeService.getCustomerPortalUrl(SIMULATED_EMAIL);
  } catch (err: unknown) {
    error = err instanceof Error ? err.message : 'No se pudo generar el acceso al portal.';
  }

  return (
    <main className="container mx-auto py-10 px-4 max-w-md text-center">
      <h1 className="text-2xl font-bold mb-6">Mis Facturas</h1>
      
      <div className="bg-gray-50 border rounded-lg p-6 space-y-4">
        <p className="text-sm text-gray-500 italic">
          Gestión de facturación para:<br/>
          <span className="font-semibold text-gray-900">{SIMULATED_EMAIL}</span>
        </p>

        {error ? (
          <div className="p-3 bg-red-100 text-red-700 rounded-md text-sm">
            {error}
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-xs text-gray-400">
              Haz clic abajo para abrir tu portal personal de Stripe en una nueva pestaña.
            </p>
            <a
              href={portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-3 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium transition-colors"
            >
              Abrir Portal de Facturación →
            </a>
          </div>
        )}
      </div>

      <p className="mt-8 text-xs text-gray-400">
        Esta página se genera completamente en el servidor (Server Component).
      </p>
    </main>
  );
}
