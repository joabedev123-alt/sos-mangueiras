"use client";

import { FormEvent, useState } from "react";
import { siteConfig } from "@/config/site";
import { contactFormWhatsAppUrl } from "@/lib/whatsapp";

const assuntos = [
  "Orçamento geral",
  ...siteConfig.services.map((s) => s.title),
  "Consulta de produto do catálogo",
  "Outro",
];

export function ContactForm() {
  const [nome, setNome] = useState("");
  const [assunto, setAssunto] = useState(assuntos[0]);
  const [descricao, setDescricao] = useState("");
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!nome.trim() || !assunto.trim() || !descricao.trim()) {
      setError("Preencha nome, assunto e descrição para continuar.");
      return;
    }
    setError("");
    const url = contactFormWhatsAppUrl({ nome, assunto, descricao });
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="form-sos" onSubmit={onSubmit} noValidate>
      <div className="mb-3">
        <label className="form-label" htmlFor="nome">
          Nome
        </label>
        <input
          id="nome"
          name="nome"
          className="form-control"
          autoComplete="name"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="assunto">
          Assunto ou serviço
        </label>
        <select
          id="assunto"
          name="assunto"
          className="form-select"
          value={assunto}
          onChange={(e) => setAssunto(e.target.value)}
          required
        >
          {assuntos.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="descricao">
          Descrição
        </label>
        <textarea
          id="descricao"
          name="descricao"
          className="form-control"
          rows={5}
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          required
          placeholder="Informe equipamento, medidas, referência ou o que precisa."
        />
      </div>
      {error ? (
        <p className="text-danger small" role="alert">
          {error}
        </p>
      ) : null}
      <p className="muted-note">Você poderá enviar fotos na conversa.</p>
      <button type="submit" className="btn btn-sos">
        Continuar no WhatsApp
      </button>
    </form>
  );
}
