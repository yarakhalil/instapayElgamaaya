import { ArrowUp, ArrowDown } from "lucide-react";

function StatCard({ icon: Icon, title, value, unit, trend, compareLabel, bg, iconBg }) {
    const isPositive = trend >= 0;

    return (
        <div className={`rounded-xl border border-slate-100 p-4 ${bg}`}>
            <div className="flex items-center gap-4">

                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white ${iconBg}`}>
                    <Icon size={24} />
                </div>


                <div>
                    <div className="text-sm text-slate-600">{title}</div>
                    <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-slate-900">{value}</span>
                        {unit && <span className="text-sm font-semibold text-slate-600">{unit}</span>}
                        {trend !== undefined && (
                            <span
                                className={`flex items-center text-xs font-semibold ${isPositive ? "text-green-600" : "text-red-500"
                                    }`}
                            >
                                {isPositive ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
                                {Math.abs(trend)}%
                            </span>
                        )}
                    </div>
                </div>
            </div>


            <div className="mt-3 text-xs text-slate-400">{compareLabel}</div>
        </div>
    );
}

export default StatCard;