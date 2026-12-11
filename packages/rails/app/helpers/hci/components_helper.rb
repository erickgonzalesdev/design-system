# frozen_string_literal: true

module Hci
  module ComponentsHelper
    VARIANTS = %w[default accent ghost].freeze
    SIZES = %w[sm md lg].freeze
    LABEL_TONES = %w[primary secondary muted accent].freeze

    # hci_button "Capture", variant: :accent, size: :sm
    # hci_button "Save", href: save_path, data: { turbo_method: :post }
    def hci_button(label = nil, href: nil, variant: :default, size: :md, type: "button", **html, &block)
      variant = normalize_token(variant, VARIANTS, "default")
      size = normalize_token(size, SIZES, "md")
      classes = class_names(
        "hci-button",
        "hci-button--#{variant}",
        ("hci-button--#{size}" unless size == "md"),
        html.delete(:class)
      )

      content = block ? capture(&block) : label
      attrs = html.merge(class: classes)

      if href
        link_to(content, href, **attrs)
      else
        button_tag(content, type: type, **attrs)
      end
    end

    # hci_panel { ... }
    # hci_panel tag: :aside, flush: true do ... end
    def hci_panel(tag: :section, flush: false, **html, &block)
      raise ArgumentError, "hci_panel requires a block" unless block

      classes = class_names("hci-panel", ("hci-panel--flush" if flush), html.delete(:class))
      content_tag(tag, capture(&block), **html.merge(class: classes))
    end

    # hci_label "Transport", tone: :accent
    def hci_label(text = nil, tone: :secondary, uppercase: true, **html, &block)
      tone = normalize_token(tone, LABEL_TONES, "secondary")
      classes = class_names(
        "hci-label",
        ("hci-label--#{tone}" unless tone == "secondary"),
        ("hci-label--plain" unless uppercase),
        html.delete(:class)
      )
      content = block ? capture(&block) : text
      content_tag(:span, content, **html.merge(class: classes))
    end

    # hci_stylesheet_tags — include tokens + components once in layout
    def hci_stylesheet_tags
      safe_join(
        [
          stylesheet_link_tag("hci/tokens", media: "all"),
          stylesheet_link_tag("hci/components", media: "all")
        ],
        "\n"
      )
    end

    private

    def normalize_token(value, allowed, fallback)
      token = value.to_s
      allowed.include?(token) ? token : fallback
    end
  end
end
