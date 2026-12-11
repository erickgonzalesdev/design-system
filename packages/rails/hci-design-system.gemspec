# frozen_string_literal: true

require_relative "lib/hci/design_system/version"

Gem::Specification.new do |spec|
  spec.name          = "hci-design-system"
  spec.version       = Hci::DesignSystem::VERSION
  spec.authors       = ["HCI"]
  spec.email         = ["dev@example.com"]

  spec.summary       = "HCI design system for Rails + Hotwire"
  spec.description   = "Shared HCI tokens, helpers, partials, and Stimulus controllers for Rails apps using Hotwire."
  spec.homepage      = "https://github.com/erickgonzalesdev/design-system"
  spec.license       = "Nonstandard"
  spec.required_ruby_version = ">= 3.1.0"

  spec.files = Dir.chdir(__dir__) do
    Dir[
      "lib/**/*",
      "app/**/*",
      "vendor/**/*",
      "README.md",
      "hci-design-system.gemspec"
    ]
  end

  spec.require_paths = ["lib"]

  spec.add_dependency "rails", ">= 7.1"
end
