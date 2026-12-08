<?php

namespace Hci\DesignSystem\View\Components;

use Illuminate\View\Component;
use Illuminate\View\View;

class Panel extends Component
{
    public function __construct(
        public string $as = 'section',
        public bool $flush = false,
    ) {
        if (! in_array($this->as, ['div', 'section', 'aside', 'header', 'footer'], true)) {
            $this->as = 'section';
        }
    }

    public function classes(): string
    {
        return collect([
            'hci-panel',
            $this->flush ? 'hci-panel--flush' : null,
        ])->filter()->implode(' ');
    }

    public function render(): View
    {
        return view('hci::components.panel');
    }
}
