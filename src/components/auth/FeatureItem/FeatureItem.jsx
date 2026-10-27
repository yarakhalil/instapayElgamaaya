// src/components/auth/FeatureItem/FeatureItem.jsx
function FeatureItem({ icon: Icon, title, description }) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
        <Icon size={22} className="text-blue-400" />
      </div>

      <div>
        <div className="text-sm font-semibold text-white">{title}</div>
        <div className="text-xs text-slate-300">{description}</div>
      </div>
    </div>
  );
}

export default FeatureItem;