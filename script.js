
        document.querySelectorAll('.code-label').forEach((label) => label.remove());

        async function copyBlockText(sourceElement, buttonElement, copiedLabel) {
            const originalLabel = buttonElement.textContent;
            const contentText = sourceElement.innerText.trim().replace(/^"|"$/g, '');

            try {
                await navigator.clipboard.writeText(contentText);
                buttonElement.textContent = copiedLabel;
            } catch (error) {
                const tempArea = document.createElement('textarea');
                tempArea.value = contentText;
                document.body.appendChild(tempArea);
                tempArea.select();
                document.execCommand('copy');
                document.body.removeChild(tempArea);
                buttonElement.textContent = copiedLabel;
            }

            setTimeout(() => {
                buttonElement.textContent = originalLabel;
            }, 1200);
        }

        document.querySelectorAll('.prompt-text').forEach((promptBlock) => {
            const wrap = document.createElement('div');
            wrap.className = 'copyable-block';
            promptBlock.parentNode.insertBefore(wrap, promptBlock);
            wrap.appendChild(promptBlock);
            promptBlock.classList.add('has-copy-control');

            const copyButton = document.createElement('button');
            copyButton.type = 'button';
            copyButton.className = 'copy-btn prompt-copy-btn';
            copyButton.textContent = 'Copy Prompt';
            copyButton.addEventListener('click', () => copyBlockText(promptBlock, copyButton, 'Copied Prompt!'));
            wrap.appendChild(copyButton);
        });

        document.querySelectorAll('.feature pre').forEach((codeBlock) => {
            const wrap = document.createElement('div');
            wrap.className = 'copyable-block';
            codeBlock.parentNode.insertBefore(wrap, codeBlock);
            wrap.appendChild(codeBlock);
            codeBlock.classList.add('has-copy-control');

            const copyButton = document.createElement('button');
            copyButton.type = 'button';
            copyButton.className = 'copy-btn code-copy-btn';
            copyButton.textContent = 'Copy JS Code';
            copyButton.addEventListener('click', () => copyBlockText(codeBlock, copyButton, 'Copied JS!'));
            wrap.appendChild(copyButton);
        });

        document.querySelectorAll('.feature .copyable-block').forEach((wrapper) => {
            const codeBlock = wrapper.querySelector('pre');
            const copyButton = wrapper.querySelector('.code-copy-btn');
            if (!codeBlock || !copyButton) return;

            const revealButton = document.createElement('button');
            revealButton.type = 'button';
            revealButton.className = 'copy-btn reveal-code-btn';
            revealButton.textContent = 'v Reveal JS Code';
            wrapper.appendChild(revealButton);

            codeBlock.style.display = 'none';
            codeBlock.classList.remove('has-copy-control');
            copyButton.style.display = 'none';

            revealButton.addEventListener('click', () => {
                const isHidden = codeBlock.style.display === 'none';
                codeBlock.style.display = isHidden ? 'block' : 'none';
                copyButton.style.display = isHidden ? 'inline-block' : 'none';
                revealButton.textContent = isHidden ? '^ Hide JS Code' : 'v Reveal JS Code';
            });
        });

        const featureJump = document.getElementById('featureJump');
        document.querySelectorAll('.feature').forEach((feature, index) => {
            const heading = feature.querySelector('h2');
            if (!heading) return;

            const featureId = `feature-${index + 1}`;
            feature.id = featureId;

            const option = document.createElement('option');
            option.value = featureId;
            option.textContent = heading.textContent.trim().replace(/^\d+\.\s*/, '');
            featureJump.appendChild(option);
        });

        featureJump.addEventListener('change', (event) => {
            const selectedId = event.target.value;
            if (!selectedId) return;
            const target = document.getElementById(selectedId);
            if (!target) return;
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });

        const backToTop = document.getElementById('backToTop');
        window.addEventListener('scroll', () => {
            backToTop.style.display = window.scrollY > 320 ? 'inline-block' : 'none';
        });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

