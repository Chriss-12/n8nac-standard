
import { execSync } from 'node:child_process';

console.log('\n🔍 Checking n8n workflows...\n');

try {
    // Obtener los workflows desde n8n-as-code.
    const output = execSync('npx n8nac list --json', {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'pipe'],
    });

    // Convertir la respuesta JSON.
    const workflows = JSON.parse(output.trim());

    if (!Array.isArray(workflows)) {
        throw new Error('Invalid workflow response');
    }

    // Determinar el estado real de cada workflow.
    const results = workflows.map((workflow) => {
        const local = workflow.drift?.local;
        const remote = workflow.drift?.remote;

        let status = workflow.status;
        let action = '-';

        if (status === 'CONFLICT') {
            action = 'REVIEW';
        } else if (status === 'EXIST_ONLY_REMOTELY') {
            action = 'PULL';
        } else if (status === 'EXIST_ONLY_LOCALLY') {
            action = 'PUSH';
        } else if (status === 'TRACKED') {
            if (local && remote) {
                status = 'CONFLICT';
                action = 'REVIEW';
            } else if (local) {
                status = 'MODIFIED_LOCALLY';
                action = 'PUSH';
            } else if (remote) {
                status = 'MODIFIED_REMOTELY';
                action = 'PULL';
            } else if (local === false && remote === false) {
                status = 'SYNCED';
                action = 'NONE';
            }
        }

        return {
            Workflow: workflow.name,
            ID: workflow.id,
            Status: status,
            Action: action,
        };
    });

    console.table(results);

    // Mostrar resumen.
    console.log(`\nTotal workflows: ${results.length}`);
    console.log(
        `Synced: ${results.filter(w => w.Status === 'SYNCED').length}`
    );
    console.log(
        `Pending pull: ${results.filter(w => w.Action === 'PULL').length}`
    );
    console.log(
        `Pending push: ${results.filter(w => w.Action === 'PUSH').length}`
    );
    console.log(
        `Conflicts: ${results.filter(w => w.Status === 'CONFLICT').length}`
    );

    console.log('\n✔ Workflow check completed.\n');
} catch (error) {
    console.error('\n❌ Error checking workflows:');
    console.error(error.message);

    if (error.stderr) {
        console.error(error.stderr.toString());
    }

    process.exitCode = 1;
}
