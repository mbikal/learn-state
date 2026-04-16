import { useState } from "react";

const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];

export default function App() {
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(true);
  //const [test, setTest] = useState({name: "bikal"});

  function handlePrevious() {
    if (step === 1) return;
    setStep((s) => s - 1);
    //setStep((s)=> s-1);
    //setTest({name: "wwe"});
  }
  function handleNext() {
    if (step === 3) return;
    setStep((s) => s + 1);
    //setTest({name: "john"});
  }
  return (
    <>
      <button className="close" onClick={() => setIsOpen((is) => !is)}>
        &times;
      </button>
      {isOpen && (
        <div className="steps">
          <div className="numbers">
            <div className={step >= 1 ? "active" : ""}>1</div>
            <div className={step >= 2 ? "active" : ""}>2</div>
            <div className={step >= 3 ? "active" : ""}>3</div>
          </div>
          <StepMessage step={step}>{messages[step - 1]}</StepMessage>
          <div className="buttons">
            <Button
              bgColor="#7950f2"
              textColor="#fff"
              onClick={handlePrevious}
            >
              Previous <span>👈</span>
            </Button>
            <Button
              bgColor="#7950f2"
              textColor="#fff"
              onClick={handleNext}
            >
              Next <span>👉</span>
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
function Button({
  textColor,
  bgColor,
  onClick,
  children
}: {
  textColor: string;
  bgColor: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      style={{ backgroundColor: bgColor, color: textColor }}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
function StepMessage({step, children}: {
  step: number;
  children: React.ReactNode;
}) {
  return (
    <p className="message">
      <h3>Step {step}</h3> 
      {children}
    </p>
  );
}