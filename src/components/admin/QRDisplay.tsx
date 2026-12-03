"use client"

import { useEffect, useState } from "react"
import QRCode from "qrcode"
import { CHURCHES, DEFAULT_CHURCH } from "@/lib/churches"

function pathFor(slug: string) {
  return slug === DEFAULT_CHURCH ? "/guest" : `/guest/${slug}`
}

export default function QRDisplay() {
  const [qrCodes, setQrCodes] = useState<Record<string, string>>({})
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (!show) return

    const origin = window.location.origin
    Promise.all(
      CHURCHES.map(async (church) => {
        const url = `${origin}${pathFor(church.slug)}`
        const dataUrl = await QRCode.toDataURL(url, { width: 200, margin: 2 })
        return [church.slug, dataUrl] as const
      })
    ).then((entries) => setQrCodes(Object.fromEntries(entries)))
  }, [show])

  return (
    <>
      <button
        onClick={() => setShow(!show)}
        className="rounded-lg bg-gray-100 px-3 py-2 text-sm text-gray-700 hover:bg-gray-200"
      >
        {show ? "Cerrar QR" : "Mostrar QR"}
      </button>

      {show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <h2 className="mb-1 text-center text-xl font-bold text-gray-800">
              QR por iglesia
            </h2>
            <p className="mb-4 text-center text-sm text-gray-500">
              Escanea o descarga el código de cada iglesia
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CHURCHES.map((church) => {
                const qr = qrCodes[church.slug]
                const path = pathFor(church.slug)

                return (
                  <div
                    key={church.slug}
                    className="rounded-xl border border-gray-200 p-4 text-center"
                  >
                    <p className="font-semibold text-gray-800">{church.name}</p>
                    <p className="mb-2 text-xs text-gray-500">{path}</p>

                    {qr ? (
                      <>
                        <img
                          src={qr}
                          alt={`QR de ${church.name}`}
                          className="mx-auto mb-2"
                        />
                        <a
                          href={qr}
                          download={`qr-${church.slug}.png`}
                          className="inline-block rounded-lg bg-blue-600 px-3 py-1.5 text-xs text-white hover:bg-blue-700"
                        >
                          Descargar QR
                        </a>
                      </>
                    ) : (
                      <p className="py-8 text-sm text-gray-400">Generando...</p>
                    )}
                  </div>
                )
              })}
            </div>

            <button
              onClick={() => setShow(false)}
              className="mt-4 block w-full text-sm text-gray-500 hover:text-gray-700"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </>
  )
}
