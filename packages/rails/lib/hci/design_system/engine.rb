# frozen_string_literal: true

require "rails"

module Hci
  module DesignSystem
    class Engine < ::Rails::Engine
      isolate_namespace Hci::DesignSystem

      initializer "hci.design_system.assets" do |app|
        app.config.assets.paths << root.join("vendor/assets/stylesheets") if defined?(Sprockets)
        app.config.assets.paths << root.join("app/assets/stylesheets") if defined?(Sprockets)

        if defined?(Propshaft)
          app.config.assets.paths << root.join("vendor/assets/stylesheets")
          app.config.assets.paths << root.join("app/assets/stylesheets")
        end
      end

      initializer "hci.design_system.helpers" do
        ActiveSupport.on_load(:action_controller_base) do
          helper Hci::ComponentsHelper
        end
      end

      initializer "hci.design_system.importmap", before: "importmap" do |app|
        if app.config.respond_to?(:importmap) && app.config.importmap.respond_to?(:paths)
          app.config.importmap.paths << root.join("config/importmap.rb")
        end
      end
    end
  end
end
