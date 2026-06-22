import { Machine } from "@/lib/types"

export default function SpecTable({ machine, specLabels }: { machine: Machine; specLabels?: Record<string, string> }) {
  const _ = (key: string, fallback: string) => specLabels?.[key] || fallback
  const specs: [string, string][] = [
    [_("iceType", "Ice Type"), machine.type],
    [_("dailyCapacity", "Daily Capacity"), `${machine.capacity} Ton`],
    [_("powerConsumption", "Power Consumption"), `${machine.power} kW`],
    [_("coolingMethod", "Cooling Method"), machine.cooling],
    [_("refrigerant", "Refrigerant"), machine.refrigerant],
    [_("compressor", "Compressor"), machine.compressor],
    [_("evaporatorMaterial", "Evaporator Material"), machine.evaporator],
    [_("dimensions", "Dimensions"), machine.dimensions],
    [_("weight", "Weight"), `${machine.weight} kg`],
    [_("voltage", "Voltage"), machine.voltage],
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
