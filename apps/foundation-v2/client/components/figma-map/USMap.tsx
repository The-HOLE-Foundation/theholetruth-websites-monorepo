import { motion } from "framer-motion";

interface StateProps {
  d: string;
  name: string;
  onStateClick: (stateName: string) => void;
}

function State({ d, name, onStateClick }: StateProps) {
  return (
    <motion.path
      d={d}
      fill="#FDFDF6"
      stroke="#2C3250"
      strokeWidth="1.5"
      className="cursor-pointer"
      whileHover={{
        scale: 1.05,
        fill: "#E8E8E0",
        transition: {
          type: "spring",
          stiffness: 400,
          damping: 10
        }
      }}
      whileTap={{ scale: 0.95 }}
      onClick={() => onStateClick(name)}
    />
  );
}

interface USMapProps {
  onStateClick: (stateName: string) => void;
}

export function USMap({ onStateClick }: USMapProps) {
  const states = [
    { name: "Washington", d: "M50 30 L130 30 L130 80 L50 80 Z" },
    { name: "Montana", d: "M140 30 L220 30 L220 80 L140 80 Z" },
    { name: "North Dakota", d: "M230 30 L310 30 L310 80 L230 80 Z" },
    { name: "Minnesota", d: "M320 30 L380 30 L385 60 L380 80 L320 80 Z" },
    { name: "Wisconsin", d: "M390 50 L420 50 L420 95 L390 95 Z" },
    { name: "Michigan", d: "M430 40 L465 40 L470 50 L475 60 L470 85 L430 85 Z" },
    { name: "Maine", d: "M590 30 L620 30 L620 70 L590 70 Z" },
    { name: "Oregon", d: "M50 90 L130 90 L130 140 L50 140 Z" },
    { name: "Idaho", d: "M140 90 L180 90 L180 160 L140 160 Z" },
    { name: "Wyoming", d: "M190 90 L260 90 L260 150 L190 150 Z" },
    { name: "South Dakota", d: "M230 85 L310 85 L310 135 L230 135 Z" },
    { name: "Iowa", d: "M320 90 L380 90 L380 135 L320 135 Z" },
    { name: "Illinois", d: "M390 100 L425 100 L425 165 L390 165 Z" },
    { name: "Indiana", d: "M430 100 L460 100 L460 155 L430 155 Z" },
    { name: "Ohio", d: "M465 95 L505 95 L505 145 L465 145 Z" },
    { name: "Pennsylvania", d: "M510 85 L575 85 L575 125 L510 125 Z" },
    { name: "New York", d: "M520 60 L580 60 L580 80 L520 80 Z" },
    { name: "Vermont", d: "M580 45 L600 45 L600 75 L580 75 Z" },
    { name: "New Hampshire", d: "M600 40 L615 40 L615 70 L600 70 Z" },
    { name: "Massachusetts", d: "M580 80 L625 80 L625 95 L580 95 Z" },
    { name: "Nevada", d: "M70 145 L130 145 L120 230 L60 230 Z" },
    { name: "Utah", d: "M140 155 L190 155 L190 225 L140 225 Z" },
    { name: "Colorado", d: "M190 155 L265 155 L265 215 L190 215 Z" },
    { name: "Nebraska", d: "M230 140 L330 140 L330 185 L230 185 Z" },
    { name: "Kansas", d: "M230 190 L330 190 L330 235 L230 235 Z" },
    { name: "Missouri", d: "M335 145 L395 145 L395 205 L335 205 Z" },
    { name: "Kentucky", d: "M400 160 L475 160 L475 195 L400 195 Z" },
    { name: "West Virginia", d: "M480 130 L520 130 L520 165 L480 165 Z" },
    { name: "Virginia", d: "M480 170 L555 170 L555 200 L480 200 Z" },
    { name: "Maryland", d: "M520 130 L565 130 L565 155 L520 155 Z" },
    { name: "Delaware", d: "M565 135 L580 135 L580 165 L565 165 Z" },
    { name: "New Jersey", d: "M575 100 L595 100 L595 135 L575 135 Z" },
    { name: "California", d: "M50 150 L65 235 L65 315 L35 315 L35 235 L50 150 Z" },
    { name: "Arizona", d: "M75 235 L140 235 L140 310 L75 310 Z" },
    { name: "New Mexico", d: "M145 230 L210 230 L210 310 L145 310 Z" },
    { name: "Oklahoma", d: "M215 240 L335 240 L335 285 L215 285 Z" },
    { name: "Arkansas", d: "M340 210 L395 210 L395 270 L340 270 Z" },
    { name: "Tennessee", d: "M400 200 L510 200 L510 240 L400 240 Z" },
    { name: "North Carolina", d: "M480 205 L570 205 L570 245 L480 245 Z" },
    { name: "South Carolina", d: "M515 250 L570 250 L570 285 L515 285 Z" },
    { name: "Texas", d: "M215 290 L335 290 L335 380 L270 380 L270 365 L215 365 Z" },
    { name: "Louisiana", d: "M340 275 L395 275 L395 345 L340 345 Z" },
    { name: "Mississippi", d: "M400 245 L435 245 L435 315 L400 315 Z" },
    { name: "Alabama", d: "M440 245 L480 245 L480 320 L440 320 Z" },
    { name: "Georgia", d: "M485 250 L530 250 L530 325 L485 325 Z" },
    { name: "Florida", d: "M485 330 L530 330 L540 385 L520 410 L500 395 L490 370 L485 330 Z" },
    { name: "Alaska", d: "M50 420 L120 420 L125 450 L100 470 L50 465 Z" },
    { name: "Hawaii", d: "M180 450 L195 450 L195 465 L180 465 Z M200 455 L215 455 L215 470 L200 470 Z M220 450 L235 450 L235 465 L220 465 Z" }
  ];

  return (
    <svg
      viewBox="0 0 650 500"
      className="w-full h-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {states.map((state) => (
        <State
          key={state.name}
          d={state.d}
          name={state.name}
          onStateClick={onStateClick}
        />
      ))}
    </svg>
  );
}
