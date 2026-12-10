"use client";

import { useState } from "react";

// Prototyp: formuläret skickar inget ännu. Koppla till e-post eller ett API senare.
export default function KontaktFormular() {
  const [skickat, setSkickat] = useState(false);
  return (
    <div className="kort">
      <h2 className="kort-rubrik">Skicka ett meddelande</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSkickat(true);
          e.currentTarget.reset();
        }}
      >
        <label htmlFor="namn">Namn</label>
        <input id="namn" name="namn" required />
        <label htmlFor="epost">E-post</label>
        <input id="epost" name="epost" type="email" required />
        <label htmlFor="amne">Jag är intresserad av</label>
        <select id="amne" name="amne">
          <option>B-körkort</option>
          <option>AM-körkort</option>
          <option>Riskutbildning</option>
          <option>Annat</option>
        </select>
        <label htmlFor="meddelande">Meddelande</label>
        <textarea id="meddelande" name="meddelande" rows={5} required />
        <button className="knapp knapp--gul" type="submit">Skicka</button>
        {skickat && <p className="form-meddelande" role="status">Tack! (Prototyp: formuläret är inte kopplat än.)</p>}
      </form>
    </div>
  );
}
