<?php
/*
 * Template Name: Canal de Contacto
 */
get_header(); ?>

<main class="z-content">

    <section style="padding:6rem 0 3rem;text-align:center">
        <div class="container reveal">
            <div class="section-label">
                <i data-lucide="radio" style="width:10px;height:10px"></i>
                Frequência_Aberta
            </div>
            <h1 class="section-title" style="margin-bottom:1rem">Invocar o Mago</h1>
            <p style="font-family:var(--body);font-style:italic;color:var(--text-dim);max-width:500px;margin:0 auto;font-size:1.05rem">
                Precisa proteger infraestrutura, extrair insights de dados brutos ou automatizar processos? Vamos conversar.
            </p>
        </div>
    </section>

    <div class="rune-divider container"><div class="rune-center"></div></div>

    <section class="section" style="padding-top:2rem">
        <div class="container-sm">
            <div style="display:grid;grid-template-columns:1fr 2fr;gap:3rem;align-items:start">

                <!-- Contact Info -->
                <div class="reveal">
                    <div class="section-label" style="margin-bottom:1.5rem">
                        <i data-lucide="signal" style="width:10px;height:10px"></i>
                        Redes
                    </div>

                    <a href="mailto:tiagomaraparaleak475@gmail.com" class="contact-link">
                        <div class="contact-link-icon">
                            <i data-lucide="mail" style="width:16px;height:16px"></i>
                        </div>
                        <span class="contact-link-text">tiagomaraparaleak475@gmail.com</span>
                    </a>

                    <a href="https://www.linkedin.com/in/tiagomaraparaleao/" target="_blank" class="contact-link">
                        <div class="contact-link-icon">
                            <i data-lucide="linkedin" style="width:16px;height:16px"></i>
                        </div>
                        <span class="contact-link-text">/in/tiagomaraparaleao</span>
                    </a>

                    <a href="https://github.com/MaraparaXD" target="_blank" class="contact-link">
                        <div class="contact-link-icon">
                            <i data-lucide="github" style="width:16px;height:16px"></i>
                        </div>
                        <span class="contact-link-text">github.com/MaraparaXD</span>
                    </a>

                    <div class="contact-link" style="cursor:default">
                        <div class="contact-link-icon">
                            <i data-lucide="map-pin" style="width:16px;height:16px"></i>
                        </div>
                        <span class="contact-link-text">Santarém, PA — Brasil</span>
                    </div>

                    <div style="margin-top:2rem;padding:1.25rem;background:rgba(245,158,11,0.04);border:1px solid var(--border)">
                        <div style="font-family:var(--mono);font-size:8px;letter-spacing:.25em;text-transform:uppercase;color:var(--amber);margin-bottom:.75rem">
                            <span style="display:inline-block;width:6px;height:6px;background:var(--amber);border-radius:50%;margin-right:.5rem;animation:pulse 2s infinite"></span>
                            Status
                        </div>
                        <p style="font-family:var(--mono);font-size:10px;color:var(--text-dim);line-height:1.6">
                            Disponível para projetos freelance e colaborações open-source.
                        </p>
                    </div>
                </div>

                <!-- Terminal Form -->
                <div class="reveal reveal-delay-2" style="background:var(--bg-card);border:1px solid var(--border);position:relative;overflow:hidden">
                    <div class="scanlines"></div>

                    <!-- Terminal bar -->
                    <div style="padding:0.9rem 1.25rem;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:.75rem;background:rgba(0,0,0,0.4)">
                        <span style="width:8px;height:8px;border-radius:50%;background:#ff5f57"></span>
                        <span style="width:8px;height:8px;border-radius:50%;background:#febc2e"></span>
                        <span style="width:8px;height:8px;border-radius:50%;background:#28c840"></span>
                        <span style="font-family:var(--mono);font-size:9px;letter-spacing:.2em;color:var(--text-muted);margin-left:.5rem">terminal_contato.exe</span>
                    </div>

                    <div style="padding:2rem;position:relative;z-index:1">
                        <div style="font-family:var(--mono);font-size:10px;color:var(--amber);margin-bottom:1.75rem">
                            $ ./send_message --to=wizard --priority=high
                        </div>

                        <form>
                            <div class="form-field">
                                <label class="form-label"><span>></span> Nome_da_Entidade</label>
                                <input type="text" class="form-input" placeholder="Identifique-se..." />
                            </div>
                            <div class="form-field">
                                <label class="form-label"><span>></span> Endereço_de_Retorno</label>
                                <input type="email" class="form-input" placeholder="seu@email.com" />
                            </div>
                            <div class="form-field">
                                <label class="form-label"><span>></span> Assunto_do_Feitiço</label>
                                <input type="text" class="form-input" placeholder="Ex: Projeto de automação..." />
                            </div>
                            <div class="form-field">
                                <label class="form-label"><span>></span> Mensagem_Arcana</label>
                                <textarea class="form-input" placeholder="O que deseja invocar?"></textarea>
                            </div>
                            <button type="button" class="btn-submit">
                                <i data-lucide="send" style="width:12px;height:12px;display:inline;vertical-align:middle;margin-right:.5rem"></i>
                                Transmitir Mensagem
                            </button>
                        </form>
                    </div>
                </div>

            </div>
        </div>
    </section>

</main>

<style>
@keyframes pulse {
    0%,100%{opacity:1} 50%{opacity:.3}
}
@media (max-width:768px) {
    .container-sm > section > div { grid-template-columns:1fr !important; }
}
</style>

<?php get_footer(); ?>