import { Machine } from "@/lib/types"

export default function SpecTable({ machine }: { machine: Machine }) {
  const specs: [string, string][] = [
    ["Ice Type", machine.type],
    ["Daily Capacity", `${machine.capacity} Ton`],
    ["Power Consumption", `${machine.power} kW`],
    ["Cooling Method", machine.cooling],
    ["Refrigerant", machine.refrigerant],
    ["Compressor", machine.compressor],
    ["Evaporator Material", machine.evaporator],
    ["Dimensions", machine.dimensions],
    ["Weight", `${machine.weight} kg`],
    ["Voltage", machine.voltage],
  ]

  return (
    <div className="border rounded-xl overflow-hidden bg-white">
      <table className="w-full text-sm">
        <tbody>
          {specs.map(([label, value], i) => (
            <tr key={label} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
              <td className="px-4 py-3 font-medium text-gray-700 w-48 border-b">{label}</td>
              <td className="px-4 py-3 text-gray-900 border-b">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
