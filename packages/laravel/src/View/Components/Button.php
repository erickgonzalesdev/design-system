<?php

namespace Hci\DesignSystem\View\Components;

use Illuminate\View\Component;
use Illuminate\View\View;

class Button extends Component
{
    public string $variant;

    public string $size;

    public function __construct(
        public ?string $href = null,
        string $variant = 'default',
        string $size = 'md',
        public string $type = 'button',
    ) {
        $this->variant = in_array($variant, ['default', 'accent', 'ghost'], true) ? $variant : 'default';
        $this->size = in_array($size, ['sm', 'md', 'lg'], true) ? $size : 'md';
    }

    public function classes(): string
    {
        return collect([
            'hci-button',
            'hci-button--'.$this->variant,
            $this->size === 'md' ? null : 'hci-button--'.$this->size,
        ])->filter()->implode(' ');
    }

    public function render(): View
    {
        return view('hci::components.button');
    }
}
