import { useState } from 'react';

type CopyButtonProps = {
  text: string;
  label: string;
};

export const CopyButton = ({ text, label }: CopyButtonProps) => {
  const [status, setStatus] = useState('');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('Copied');
    } catch {
      setStatus('Select the address and copy it');
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="inline-block rounded border border-transparent bg-slate-900 px-5 py-3 font-medium text-white hover:bg-slate-700"
      >
        {label}
      </button>
      <span role="status" className="self-center text-slate-600">
        {status}
      </span>
    </>
  );
};
