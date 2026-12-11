<?php

namespace Hci\DesignSystem\View\Components;

use Illuminate\View\Component;
use Illuminate\View\View;

class Label extends Component
{
    public string $tone;

    public function __construct(
        string $tone = 'secondary',
        public bool $uppercase = true,
    ) {
        $this->tone = in_array($tone, ['primary', 'secondary', 'muted', 'accent'], true)
            ? $tone
            : 'secondary';
    }

    public function classes(): string
    {
        return collect([
            'hci-label',
            $this->tone === 'secondary' ? null : 'hci-label--'.$this->tone,
            $this->uppercase ? null : 'hci-label--plain',
        ])->filter()->implode(' ');
    }

    public function render(): View
    {
        return view('hci::components.label');
    }
}
